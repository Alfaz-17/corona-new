import { GoogleGenAI } from "@google/genai";
import connectDB from "./db";
import { Settings } from "./models";
import { repairProductSeoSuggestion } from "./seo-validate";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

async function getGeminiContext() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables.");
  }
  await connectDB();
  const settings = await Settings.findOne();
  return settings?.geminiModel || "gemini-2.5-flash";
}

function formatGeminiError(error: any, modelName: string): Error {
  console.error("Gemini API detailed error:", error);
  let errorMessage = "AI Analysis failed.";
  if (error.status === 429 || error.message?.includes("429")) {
    errorMessage = "AI limit reached. Please wait a minute or fill details manually.";
  } else if (error.status === 404 || error.message?.includes("404")) {
    errorMessage = "AI model currently unavailable. Please try again later.";
  } else if (error.status === 403 || error.message?.includes("403")) {
    errorMessage = `Access Denied: Your API key does not have access to the model '${modelName}'. Please switch models in settings.`;
  } else if (error.message?.includes("API key")) {
    errorMessage = "Invalid Gemini API key. Please check your .env file.";
  }
  return new Error(errorMessage);
}

export async function analyzeProductImage(imageBuffer: Buffer, mimeType: string, categories: string[] = []) {
  const modelName = await getGeminiContext();

  const categoriesPrompt = categories.length > 0
    ? `Pick the most appropriate category from this list: ${categories.join(", ")}. If none fit perfectly, pick the closest one.`
    : `Suggest the most appropriate category name for this product (e.g., Marine Engines, Boat Parts, Safety Equipment, etc.)`;

  const prompt = `
    Analyze this marine product image and suggest SEO-ready product details for an e-commerce listing.
    Follow these guidelines carefully — NEVER invent model numbers, SKUs, or part numbers that are not clearly visible on the product label/image (leave them empty string "" if uncertain):
    1. title: Clear, natural product heading (H1), e.g., "[Brand] [Product Name] [Model if visible]".
    2. primaryKeyword: The single clearest search phrase a marine buyer would search (e.g., "marine fuel injection pump").
    3. keywords: 5-8 relevant secondary & application keywords (e.g., brand + part, vessel application).
    4. slug: Short, clean lowercase hyphenated URL slug based on the primary keyword/product name (e.g., "siemens-plc-s7-1200").
    5. metaTitle: Concise 50-60 character SEO title with brand/model and primary keyword.
    6. metaDescription: Natural 140-160 character summary encouraging buyer enquiries.
    7. imageAlt: Descriptive accessibility & image-SEO alt text (under 125 chars) describing what is shown.
    8. description: Concise, plain B2B technical description (50-90 words total, 2-3 short sentences) covering what the unit does, marine applications, and nameplate/condition verification before dispatch. NEVER use generic filler like "This listing presents", "meticulously refurbished", "circular economy", or "empowers engineers".
    9. brand: Manufacturer name if identifiable, otherwise "".
    10. modelNumber: Model/type visible on nameplate, otherwise "".
    11. sku: Part number visible on nameplate, otherwise "".
    12. specifications: Key-value object of visible or standard technical specifications (e.g., Application, Voltage, Condition).

    Return valid JSON in this exact format:
    {
      "title": "Product Heading",
      "primaryKeyword": "primary search term",
      "metaTitle": "50-60 char SEO title",
      "metaDescription": "140-160 char meta description",
      "imageAlt": "Descriptive product image alt text",
      "slug": "url-friendly-slug",
      "description": "Detailed technical product description",
      "categoryName": "${categoriesPrompt}",
      "brand": "Brand Name or empty string",
      "modelNumber": "Visible model or empty string",
      "sku": "Visible part number or empty string",
      "specifications": { "Key": "Value" },
      "keywords": ["kw1", "kw2"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [
        { text: prompt },
        {
          inlineData: {
            data: imageBuffer.toString("base64"),
            mimeType: mimeType
          }
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    const parsed = JSON.parse(text);
    const repaired = repairProductSeoSuggestion(parsed, {
      title: parsed.title || "",
      brandName: parsed.brand || "",
      modelNumber: parsed.modelNumber || "",
      sku: parsed.sku || "",
      condition: typeof parsed.specifications?.Condition === "string" ? parsed.specifications.Condition : "",
    });
    return {
      ...parsed,
      ...repaired,
    };
  } catch (error: any) {
    throw formatGeminiError(error, modelName);
  }
}

export interface ProductSeoSuggestionInput {
  title: string;
  brandName?: string;
  modelNumber?: string;
  sku?: string;
  categoryName?: string;
  primaryKeyword?: string;
  condition?: string;
  description?: string;
  specifications?: Record<string, any>;
}

export async function generateProductSeoSuggestions(input: ProductSeoSuggestionInput) {
  const modelName = await getGeminiContext();

  const prompt = `
    You are an SEO specialist for Corona Marine Parts (marine spare parts & ship automation supplier from Alang Shipyard, India).
    Based strictly on the verified product facts below, generate clean, natural, non-spammy SEO metadata.
    Do NOT invent unverified part numbers, ratings, or certifications not present in the facts.

    Verified Product Facts:
    - Product Title: ${input.title}
    - Brand: ${input.brandName || "Not specified"}
    - Model Number: ${input.modelNumber || "Not specified"}
    - SKU: ${input.sku || "Not specified"}
    - Category: ${input.categoryName || "Marine Spare Parts"}
    - Existing Primary Keyword: ${input.primaryKeyword || "Not set"}
    - Specifications: ${JSON.stringify(input.specifications || {})}
    - Current Description: ${input.description || "None"}

    Requirements:
    1. primaryKeyword: 1 clear buyer search phrase with Brand + Model/Part Number + Type (lowercase, 2-6 words). Keep existing if strong.
    2. keywords: 5-7 relevant secondary keywords (part number variants, brand + system, vessel application, compatible system names, Alang/India sourcing).
    3. slug: Clean lowercase hyphenated URL slug putting part number/model first cleanly (never use "alaram", use "alarm"; max 65 chars).
    4. metaTitle: 45-60 characters, readable, natural, includes Brand/Model/Part Number + product type (do NOT repeat "Corona Marine Parts" if long, or keep short "| Corona Marine").
    5. metaDescription: 135-160 characters, clear buyer summary from Alang, India + condition confirmed on quote + request quote CTA.
    6. imageAlt: Descriptive image alt text (40-120 chars), no keyword stuffing.
    7. description: If current description is under 30 words or looks like generic padded AI boilerplate ("This listing presents", "meticulously refurbished", etc.), write a concise 50-90 word (2-3 short sentences) B2B technical product description stating what the unit does, compatibility notes, and that condition & warranty terms are confirmed on the quote (never invent unverified specs/prices or hype fluff); if current description is already concise factual copy (30-140 words without fluff), return "".

    Return valid JSON:
    {
      "primaryKeyword": "...",
      "keywords": ["..."],
      "slug": "...",
      "metaTitle": "...",
      "metaDescription": "...",
      "imageAlt": "...",
      "description": "..."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [{ text: prompt }],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    const parsed = JSON.parse(text);
    return repairProductSeoSuggestion(parsed, {
      title: input.title,
      brandName: input.brandName,
      modelNumber: input.modelNumber,
      sku: input.sku,
      condition: input.condition,
    });
  } catch (error: any) {
    throw formatGeminiError(error, modelName);
  }
}
