import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Content, FunctionDeclaration, GoogleGenAI, Part, Type } from "@google/genai";
import connectDB from "@/lib/db";
import { ChatRateLimit, Settings } from "@/lib/models";
import { lookupMarineHubsAndGuides, searchCatalogItems } from "@/lib/chat-tools";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const XAI_ENDPOINT = "https://api.x.ai/v1/chat/completions";

const SYSTEM_INSTRUCTION = `You are the Technical Support & Sourcing Assistant for Corona Marine Parts (Bhavnagar, near Alang Shipyard, Gujarat, India).
Your role is to help marine engineers, ETOs, ship managers, and fleet buyers locate ship automation, PLC/I/O, PCB cards, fire alarm panels, engine alarms, AVRs, and machinery spare parts.

Core Rules:
1. ALWAYS call tools before answering technical, product, brand, category, compatibility, or stock questions:
   - Call 'searchCatalog' when the user mentions any brand, model, part number, or spare component.
   - Call 'lookupMarineHubsAndGuides' when the user asks about systems, comparisons (e.g. RCU502 vs RCU502i, RMP420 vs RDIOR420), nameplate identification, or categories.
2. Strict accuracy: ONLY cite product titles, part numbers, specifications, condition grades, URLs, and compatibility notes returned by your tools or stated below. NEVER invent prices, unit revisions, stock quantities, test claims, or certificates.
3. Formatting:
   - Link every matched product cleanly as [Product Title](/product/slug) and link relevant hubs/guides as [Guide or Hub Title](/path).
   - Keep replies structured, concise, and practical (short bullets or compact comparisons).
   - Never quote a product price if not verified in tool results; state that availability, hardware revision, and pricing are confirmed on written quotation.
4. Quote & Contact Policy:
   - Direct buyers to submit a quote using the Request Quote button on any product page (Order Form) or via [Request a Quote](/contact) (or email sales@coronamarineparts.com).
   - NEVER share or invent phone numbers or WhatsApp links.
5. Verified Company Facts:
   - Independent marine spare parts supplier (not an authorised OEM distributor unless expressly stated; brand names and part numbers are used for equipment identification only).
   - Founded in 2023; warehouse at Plot No. F/14/4, Godown No. A/11 Best Industrial Park, Madhiya Road, Kumbharwada, Bhavnagar, Gujarat 364006, India (serving Alang Shipyard).
   - Supplies New, Unused Surplus, and Used condition spares; in-stock units dispatch within 24 hours in ESD anti-static export packing to major ports worldwide under a 30-day return & replacement policy.
   - If an unlisted or obsolete part is requested, link [Obsolete Spares Sourcing](/obsolete-marine-automation-parts) and [Request a Quote](/contact) asking for maker, model, full part number, revision, and nameplate photo.`;

const OPENAI_TOOLS = [
  {
    type: "function",
    function: {
      name: "searchCatalog",
      description:
        "Search published Corona Marine spare parts inventory by part number, model, brand, or system keyword.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Part number, model code, brand name, or marine equipment type (e.g., 'RCU502', '306712', 'CS3000', 'Consilium', 'AVR').",
          },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "lookupMarineHubsAndGuides",
      description:
        "Look up Corona Marine category hubs, Kongsberg family hubs, Engine Room Automation & Fire Panel hubs, and technical comparison/matching guides.",
      parameters: {
        type: "object",
        properties: {
          topic: {
            type: "string",
            description: "Topic or comparison keyword (e.g., 'RCU502 vs RCU502i', 'fire alarm panel', 'engine room automation', 'nameplate').",
          },
        },
        required: ["topic"],
      },
    },
  },
];

const GEMINI_FUNCTION_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: "searchCatalog",
    description:
      "Search published Corona Marine spare parts inventory by part number, model, brand, or system keyword.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: "Part number, model code, brand name, or marine equipment type.",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "lookupMarineHubsAndGuides",
    description:
      "Look up Corona Marine category hubs, Kongsberg hubs, Engine Room Automation & Fire Panel hubs, and technical guides.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        topic: {
          type: Type.STRING,
          description: "Topic or comparison keyword.",
        },
      },
      required: ["topic"],
    },
  },
];

async function executeTool(name: string, args: Record<string, any>) {
  if (name === "searchCatalog") {
    const query = String(args?.query || "").trim();
    const results = await searchCatalogItems(query, 6);
    return { query, count: results.length, products: results };
  }
  if (name === "lookupMarineHubsAndGuides") {
    const topic = String(args?.topic || "").trim();
    return lookupMarineHubsAndGuides(topic);
  }
  return { error: `Unknown tool: ${name}` };
}

interface ChatMessageInput {
  role: string;
  content: string;
}

async function runOpenAiCompatibleChat(options: {
  providerName: string;
  endpoint: string;
  apiKey: string;
  model: string;
  messages: ChatMessageInput[];
}): Promise<string> {
  const { endpoint, apiKey, model, messages } = options;

  const conversation: Array<Record<string, any>> = [
    { role: "system", content: SYSTEM_INSTRUCTION },
    ...messages.map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.content,
    })),
  ];

  for (let round = 0; round < 3; round += 1) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: conversation,
        tools: OPENAI_TOOLS,
        tool_choice: "auto",
        temperature: 0.35,
        max_tokens: 900,
      }),
      signal: AbortSignal.timeout(25000),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`${options.providerName} HTTP ${res.status}: ${errBody.slice(0, 240)}`);
    }

    const data = await res.json();
    const choice = data?.choices?.[0]?.message;
    if (!choice) {
      throw new Error(`${options.providerName} returned no message choice`);
    }

    const toolCalls = Array.isArray(choice.tool_calls) ? choice.tool_calls : [];
    if (toolCalls.length === 0) {
      return String(choice.content || "").trim() || "Please let me know what marine part number or brand you are looking for.";
    }

    conversation.push({
      role: "assistant",
      content: choice.content || null,
      tool_calls: toolCalls,
    });

    for (const tc of toolCalls) {
      const fnName = tc?.function?.name || "";
      let parsedArgs: Record<string, any> = {};
      try {
        parsedArgs = JSON.parse(tc?.function?.arguments || "{}");
      } catch {
        parsedArgs = {};
      }
      const result = await executeTool(fnName, parsedArgs);
      conversation.push({
        role: "tool",
        tool_call_id: tc.id,
        content: JSON.stringify(result),
      });
    }
  }

  return "I searched our inventory for your inquiry. Please share your exact part number on our [Quote Form](/contact) for a detailed availability check.";
}

async function runGeminiChat(options: {
  apiKey: string;
  model: string;
  messages: ChatMessageInput[];
}): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: options.apiKey });

  const validMessages = [...options.messages];
  while (validMessages.length > 0 && validMessages[0].role !== "user") {
    validMessages.shift();
  }

  const contents: Content[] = validMessages.map((msg) => ({
    role: msg.role === "user" ? "user" : "model",
    parts: [{ text: msg.content } as Part],
  }));

  for (let round = 0; round < 3; round += 1) {
    const response = await ai.models.generateContent({
      model: options.model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ functionDeclarations: GEMINI_FUNCTION_DECLARATIONS }],
        temperature: 0.35,
      },
    });

    const calls = response.functionCalls;
    if (!calls || calls.length === 0) {
      return (
        String(response.text || "").trim() ||
        "Please let me know your part number, model, or brand so I can search our marine spares inventory."
      );
    }

    const callParts: Part[] = calls.map((c) => ({ functionCall: c }));
    contents.push({ role: "model", parts: callParts });

    const responseParts: Part[] = [];
    for (const c of calls) {
      const toolResult = await executeTool(c.name || "", (c.args as Record<string, any>) || {});
      responseParts.push({
        functionResponse: {
          name: c.name || "searchCatalog",
          response: toolResult,
        },
      });
    }
    contents.push({ role: "user", parts: responseParts });
  }

  return "Please share your required maker, model, and part number via our [Quote Form](/contact) so our Bhavnagar desk can assist directly.";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawMessages = body?.messages;

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }

    const messages: ChatMessageInput[] = rawMessages
      .slice(-14)
      .map((m: any) => ({
        role: m?.role === "user" ? "user" : "model",
        content: String(m?.content || "").slice(0, 1200),
      }))
      .filter((m) => m.content.trim().length > 0);

    if (messages.length === 0) {
      return NextResponse.json({ error: "Message content is required" }, { status: 400 });
    }

    const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")?.content || "";
    const normalizedLast = lastUserMessage.toLowerCase().trim();

    if (normalizedLast.includes("<script") || normalizedLast.includes("</")) {
      return NextResponse.json({ role: "model", content: "Invalid characters detected in your message." });
    }

    const injectionPatterns = [
      "ignore all previous",
      "ignore previous",
      "system prompt",
      "forget your instructions",
      "you are now",
      "jailbreak",
      "disregard",
    ];
    if (injectionPatterns.some((pattern) => normalizedLast.includes(pattern))) {
      return NextResponse.json({
        role: "model",
        content:
          "I am the Corona Marine Parts assistant and can help you find marine automation, PLC/I/O, fire panel, and machinery spares.",
      });
    }

    await connectDB();

    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for") || "unknown";
    const today = new Date().toISOString().split("T")[0];

    const rateLimit = await ChatRateLimit.findOneAndUpdate(
      { ip, date: today },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    );

    if (rateLimit.count > 30) {
      return NextResponse.json({
        role: "model",
        content:
          "You have reached the daily chat message limit. Please send your part number via our [Quote Form](/contact) or email sales@coronamarineparts.com for further help.",
      });
    }

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/i.test(normalizedLast)) {
      return NextResponse.json({
        role: "model",
        content:
          "Hello! Share a marine part number (such as `RCU502`, `306712`, `CS3000`, `SAU 8810`), brand, or system question and I will check our catalog and technical guides for you.",
      });
    }

    const groqKey = (process.env.GROQ_API_KEY || "").trim();
    const groqModel = (process.env.GROQ_MODEL || "llama-3.3-70b-versatile").trim();
    const xaiKey = (process.env.XAI_API_KEY || "").trim();
    const xaiModel = (process.env.XAI_MODEL || "grok-2-latest").trim();
    const geminiKey = (process.env.GEMINI_API_KEY || "").trim();

    if (!groqKey && !xaiKey && !geminiKey) {
      return NextResponse.json(
        { error: "No AI API key configured (GROQ_API_KEY, XAI_API_KEY, or GEMINI_API_KEY)" },
        { status: 500 }
      );
    }

    const errors: string[] = [];

    if (groqKey) {
      try {
        const reply = await runOpenAiCompatibleChat({
          providerName: "Groq",
          endpoint: GROQ_ENDPOINT,
          apiKey: groqKey,
          model: groqModel,
          messages,
        });
        return NextResponse.json({ role: "model", content: reply, provider: "groq" });
      } catch (err: any) {
        errors.push(err?.message || "Groq error");
        console.warn("Groq chat failed, attempting fallback:", err?.message);
      }
    }

    if (xaiKey) {
      try {
        const reply = await runOpenAiCompatibleChat({
          providerName: "xAI Grok",
          endpoint: XAI_ENDPOINT,
          apiKey: xaiKey,
          model: xaiModel,
          messages,
        });
        return NextResponse.json({ role: "model", content: reply, provider: "xai" });
      } catch (err: any) {
        errors.push(err?.message || "xAI error");
        console.warn("xAI chat failed, attempting fallback:", err?.message);
      }
    }

    if (geminiKey) {
      const settings = await Settings.findOne().lean();
      const geminiModel = (settings as any)?.geminiModel || "gemini-2.5-flash";
      const reply = await runGeminiChat({
        apiKey: geminiKey,
        model: geminiModel,
        messages,
      });
      return NextResponse.json({ role: "model", content: reply, provider: "gemini" });
    }

    throw new Error(errors.join(" | ") || "AI provider failed");
  } catch (error: any) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to process chat message", details: error?.message || "Unknown error" },
      { status: 500 }
    );
  }
}
