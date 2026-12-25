import { GoogleGenAI } from "@google/genai";
import connectDB from "./db";
import { Settings } from "./models";
import { formatProductConditionLabel, repairProductSeoSuggestion } from "./seo-validate";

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
    : `Suggest the most appropriate category name for this product (e.g., Marine Automation, Engine & Machinery, Fire & Safety, Industrial Electronics).`;

  const prompt = `
    Analyze this marine product image and generate product + SEO fields strictly following Corona Marine Parts' exact formulas.
    NEVER invent model numbers, revisions, or part numbers that are not clearly printed on the unit label (leave "" if uncertain).

    Exact Field Formulas:
    1. title (Product name / H1): Brand + Model + Part number + Type (e.g. "Kongsberg RMP420 306712 Multipurpose I/O Module").
    2. brand: Manufacturer name visible on nameplate, otherwise "".
    3. modelNumber: Model code printed on label (e.g. "RMP420"), otherwise "".
    4. mpn: Exact manufacturer part number printed on label (e.g. "306712"), otherwise "".
    5. sku: Same verified part number or empty string if absent.
    6. metaTitle (50-60 chars): "Brand Model Part no. Type | Corona Marine". If > 60 chars, drop "| Corona Marine" first — NEVER drop the part number.
    7. metaDescription (130-160 chars): "Condition + Brand Model (Part no.) + Type from Alang, India. 24h dispatch to every port worldwide & 30-day return." (Default condition to "Reconditioned" unless visibly new packaging).
    8. slug: lowercase "brand-model-partnumber-type" (e.g. "kongsberg-rmp420-306712-io-module").
    9. imageAlt: "Brand Model Type, front view" (NO "| Corona Marine" suffix).
    10. summary: 1 concise technical sentence summarizing what it is and what system it serves.
    11. primaryKeyword: lowercase "brand model partnumber type" search phrase.
    12. keywords: 5-7 factual marine search terms (brand + part no., model spacing variants, ship systems).
    13. alternatePartNumbers: formatting variants of the exact printed model/part no. (e.g. hyphen/no-hyphen).
    14. description: Follow this exact line structure cleanly (110-160 words total, factual B2B tone):
        What it is: [Brand] [Model] is a [type] used in [system].
        What it does: [Two to three factual sentences on its function.]
        This unit: [Condition], revision/quantity/test verification stated on quotation and pre-dispatch nameplate photos.
        Compatibility: [Confirmed systems only, and instruct buyer to match nameplate part number & revision.]
        Supply: [24-hour dispatch for stocked items in ESD export packing to every port worldwide, 30-day return policy.]
        Action: Send your label photo for a quote.
    15. faqs: 3 real buyer questions & concise factual answers (compatibility, 30-day return & inspection, 24h every-port dispatch).
    16. specifications: Key-value object of visible nameplate specs (e.g., Brand, Model, Part Number, Supply Voltage, Application).

    Return valid JSON in this exact shape:
    {
      "title": "...",
      "brand": "...",
      "modelNumber": "...",
      "mpn": "...",
      "sku": "...",
      "primaryKeyword": "...",
      "metaTitle": "...",
      "metaDescription": "...",
      "summary": "...",
      "imageAlt": "...",
      "slug": "...",
      "description": "...",
      "categoryName": "${categoriesPrompt}",
      "specifications": { "Key": "Value" },
      "keywords": ["kw1", "kw2"],
      "alternatePartNumbers": ["alt1", "alt2"],
      "faqs": [{ "question": "...", "answer": "..." }]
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
      mpn: parsed.mpn || parsed.sku || "",
      sku: parsed.sku || parsed.mpn || "",
      condition: typeof parsed.specifications?.Condition === "string" ? parsed.specifications.Condition : "refurbished",
    });
    return {
      ...parsed,
      ...repaired,
      mpn: parsed.mpn || parsed.sku || "",
    };
  } catch (error: any) {
    throw formatGeminiError(error, modelName);
  }
}

export interface ProductSeoSuggestionInput {
  title: string;
  brandName?: string;
  modelNumber?: string;
  mpn?: string;
  sku?: string;
  condition?: string;
  categoryName?: string;
  compatibleWith?: string;
  primaryKeyword?: string;
  description?: string;
  specifications?: Record<string, any>;
}

export async function generateProductSeoSuggestions(input: ProductSeoSuggestionInput) {
  const modelName = await getGeminiContext();
  const conditionLabel = formatProductConditionLabel(input.condition);
  const partNumber = (input.mpn || input.sku || "").trim();

  const prompt = `
    You are an SEO specialist for Corona Marine Parts (marine spare parts supplier in Alang, Gujarat, India).
    Generate SEO & product copy strictly following our exact product framework using ONLY the verified facts below.

    Verified Product Facts:
    - Product Name / Title: ${input.title}
    - Brand: ${input.brandName || "Not specified"}
    - Model: ${input.modelNumber || "Not specified"}
    - Part Number (MPN / SKU): ${partNumber || "Not specified"}
    - Condition: ${conditionLabel}
    - Category: ${input.categoryName || "Marine Spare Parts"}
    - Compatible Systems: ${input.compatibleWith || "Not specified"}
    - Specifications: ${JSON.stringify(input.specifications || {})}
    - Current Description: ${input.description || "None"}

    Exact Formulas Required:
    1. title (Product name / H1): Brand + Model + Part number + Type (e.g. "Kongsberg RMP420 306712 Multipurpose I/O Module").
    2. metaTitle (50-60 chars): "Brand Model Part no. Type | Corona Marine". If > 60 chars, drop "| Corona Marine" first — NEVER drop the part number.
    3. metaDescription (130-160 chars): "${conditionLabel} + Brand Model (Part no.) + Type from Alang, India. 24h dispatch to every port worldwide & 30-day return."
    4. slug: "brand-model-partnumber-type" (lowercase, hyphenated, never "alaram").
    5. imageAlt: "Brand Model Type, front view".
    6. summary: 1 concise technical sentence summarizing what it is and its shipboard role.
    7. primaryKeyword: lowercase "brand model partnumber type" search phrase.
    8. keywords: 5-7 relevant search phrases + alternatePartNumbers (hyphen/space variants).
    9. description: Must follow this 6-line B2B structure (110-160 words, plain technical English, no fluff):
       What it is: [Brand] [Model] is a [type] used in [system].
       What it does: [2-3 sentences on function.]
       This unit: ${conditionLabel} condition (${partNumber || input.modelNumber || "verified label"}), revision & test details confirmed on quote with unit photos.
       Compatibility: [Confirmed systems only, instruct buyer to check label part # & revision.]
       Supply: 24-hour dispatch for stocked items in ESD export packing to every major port worldwide, backed by our 30-day return policy.
       Action: Send your label photo for a quote.
    10. faqs: 3 real buyer Q&As (compatibility/revision, 30-day return & inspection, 24h every-port delivery).

    Return valid JSON:
    {
      "title": "...",
      "primaryKeyword": "...",
      "keywords": ["..."],
      "alternatePartNumbers": ["..."],
      "slug": "...",
      "metaTitle": "...",
      "metaDescription": "...",
      "summary": "...",
      "imageAlt": "...",
      "description": "...",
      "faqs": [{ "question": "...", "answer": "..." }]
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
      mpn: input.mpn,
      sku: input.sku,
      condition: input.condition,
      categoryName: input.categoryName,
      compatibleWith: input.compatibleWith,
    });
  } catch (error: any) {
    throw formatGeminiError(error, modelName);
  }
}
