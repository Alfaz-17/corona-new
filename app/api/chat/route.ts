import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { GoogleGenAI, Type } from "@google/genai";
import connectDB from "@/lib/db";
import { Product, Settings, ChatRateLimit } from "@/lib/models";
import { getProductSlug } from "@/lib/utils";

const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

// Define the tool for searching products
const searchProductsTool = {
  functionDeclarations: [
    {
      name: "searchProducts",
      description: "Search the database for products based on a query. Use this when the user asks about availability, details, or asks to find a product.",
      parameters: {
        type: Type.OBJECT,
        properties: {
          query: {
            type: Type.STRING,
            description: "The search keyword (e.g., 'Siemens S7', 'marine pump', 'engine')",
          },
        },
        required: ["query"],
      },
    },
  ],
};

const SYSTEM_INSTRUCTION = `You are the Customer Support Assistant for Corona Marine Parts.
Your goal is to help customers find marine spare parts, ship automation systems, engine room machinery, and marine electronics.
Always be polite, factual, and helpful. Do not invent prices, stock availability, certifications, or warranty periods that are not in the database.
When a user asks for a product, ALWAYS use the 'searchProducts' tool to search the database.
When you find products using the tool, provide them to the user using markdown links in the format: [Product Title](/product/slug). Include a brief description from the returned data and the price only if available.
If no products are found in the database, politely inform the user that the item is not currently listed in our online inventory. Ask them to share their Company Name, Email Address, and the part number or nameplate details so our team can check warehouse/yard availability and send a quote.
Our verified business details:
- Founded in 2023 in Bhavnagar, near Alang Shipyard, Gujarat, India.
- Address: Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India.
- We ship worldwide via air courier and freight.
- Contact: Quote Form (/contact) | Email: sales@coronamarineparts.com
- Condition (new, unused surplus, or used) and applicable warranty terms are stated per item on the quotation; parts are inspected before dispatch.
`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key not configured" }, { status: 500 });
    }

    await connectDB();
    
    // Rate Limiting (Max 10 per day per IP)
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || "unknown";
    const today = new Date().toISOString().split("T")[0];
    
    const rateLimit = await ChatRateLimit.findOneAndUpdate(
      { ip, date: today },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );
    
    if (rateLimit.count > 10) {
      return NextResponse.json({ 
        role: "model",
        content: "I apologize, but you have reached the maximum number of daily messages (10). Please contact us directly at sales@coronamarineparts.com for further assistance, or try again tomorrow!"
      });
    }

    // --- INPUT SANITIZER (SECURITY / PROMPT INJECTION PROTECTION) ---
    const lastMessageRaw = messages[messages.length - 1].content;
    const lastMessage = lastMessageRaw.toLowerCase();
    
    // 1. Basic XSS / HTML sanitization
    if (lastMessage.includes("<script") || lastMessage.includes("</")) {
      return NextResponse.json({ role: "model", content: "Invalid characters detected in your message." });
    }

    // 2. Prompt Injection Detection
    const maliciousPatterns = [
      "ignore all previous",
      "ignore previous",
      "system prompt",
      "forget your instructions",
      "you are now",
      "jailbreak",
      "disregard"
    ];

    if (maliciousPatterns.some(pattern => lastMessage.includes(pattern))) {
      return NextResponse.json({ 
        role: "model", 
        content: "I am Corona Marine's AI Assistant and can only assist you with inquiries related to marine spare parts and our business." 
      });
    }
    // ----------------------------------------------------------------

    // --- INTENT ROUTING (COST OPTIMIZATION) ---
    
    // Words that indicate they are looking for a product (route to Gemini)
    const productKeywords = ["have", "stock", "price", "buy", "product", "part", "plc", "engine", "pump", "motor", "search", "looking", "need", "cost"];
    const isAskingForProduct = productKeywords.some(kw => lastMessage.includes(kw));

    if (!isAskingForProduct) {
      if (lastMessage.includes("email") || lastMessage.includes("contact") || lastMessage.includes("phone")) {
        return NextResponse.json({ role: "model", content: "You can reach our team directly at sales@coronamarineparts.com." });
      }
      if (lastMessage.includes("shipping") || lastMessage.includes("ship") || lastMessage.includes("delivery")) {
        return NextResponse.json({ role: "model", content: "We ship worldwide from Bhavnagar (near Alang Shipyard), Gujarat, India via air courier and freight. Parts are inspected and securely packed prior to dispatch." });
      }
      if (lastMessage.includes("location") || lastMessage.includes("where are you") || lastMessage.includes("address")) {
        return NextResponse.json({ role: "model", content: "We are located at Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India — near Alang Shipyard." });
      }
      if (lastMessage === "hi" || lastMessage === "hello" || lastMessage === "hey") {
        return NextResponse.json({ role: "model", content: "Hello! How can I help you today? You can ask me to search for specific marine spare parts or ask about our business." });
      }
    }
    // ------------------------------------------

    // Check settings for preferred model
    const settings = await Settings.findOne();
    const modelName = settings?.geminiModel || "gemini-2.5-flash";

    // Format history for Gemini. Gemini API requires the first message to be from a 'user'.
    // We remove any leading 'model' messages (like the initial greeting).
    const validMessages = [...messages];
    while (validMessages.length > 0 && validMessages[0].role !== "user") {
      validMessages.shift();
    }

    const contents = validMessages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    let response = await ai.models.generateContent({
      model: modelName,
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [searchProductsTool],
        temperature: 0.7,
      }
    });

    // Handle tool call (Function Calling)
    if (response.functionCalls && response.functionCalls.length > 0) {
      const call = response.functionCalls[0];
      
      if (call.name === "searchProducts") {
        const args = call.args as any;
        const query = args?.query || "";
        
        console.log(`AI called searchProducts with query: "${query}"`);
        
        // Execute the database search
        let dbResults = [];
        if (query) {
          // Search only published products across title, part numbers, model, and keywords
          const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
          const products = await Product.find({
            published: { $ne: false },
            $or: [
              { title: { $regex: regex } },
              { description: { $regex: regex } },
              { modelNumber: { $regex: regex } },
              { mpn: { $regex: regex } },
              { sku: { $regex: regex } },
              { alternatePartNumbers: { $in: [regex] } },
              { keywords: { $in: [regex] } }
            ]
          }).select('title slug price availability brandName modelNumber mpn').limit(5).lean();
          
          dbResults = products.map(p => ({
            title: p.title,
            slug: getProductSlug(p as any),
            price: p.price,
            availability: p.availability,
            brand: p.brandName || "Unknown"
          }));
        }

        // Add the tool call from the model to the contents
        contents.push({
          role: "model",
          parts: [{ functionCall: call }]
        });

        // Add the tool response from the system to the contents
        contents.push({
          role: "user",
          parts: [{
            functionResponse: {
              name: call.name,
              response: { results: dbResults }
            }
          }]
        });

        console.log("Database results returned to AI:", dbResults.length);

        // Call the model again with the tool response
        response = await ai.models.generateContent({
          model: modelName,
          contents: contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            tools: [searchProductsTool],
            temperature: 0.7,
          }
        });
      }
    }

    return NextResponse.json({
      role: "model",
      content: response.text || "I'm sorry, I couldn't generate a response."
    });

  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ 
      error: "Failed to process chat message", 
      details: error.message 
    }, { status: 500 });
  }
}
