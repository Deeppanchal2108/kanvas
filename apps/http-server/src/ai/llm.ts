import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SYSTEM_PROMPT } from "./prompt";
import {
    AgentInputSchema,
    AgentOutputSchema,
} from "./schema";

/** Strip Gemini markdown fences */
function extractJson(raw: string): string {
    return raw
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/g, "")
        .trim();
}

export async function runCanvasAgent(rawInput: unknown) {
    // 1️⃣ Validate input
    const input = AgentInputSchema.parse(rawInput);

    // 2️⃣ Gemini LLM
    const llm = new ChatGoogleGenerativeAI({
        model: "gemini-2.5-flash",
        temperature: 0,
        apiKey: "AIzaSyApE2XmLPCHARH9KZPxyCxF-OJtLMddjYA", // ⚠️ move key to env
    });

    // 3️⃣ Messages
    const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...input.chatHistory,
        {
            role: "user",
            content: JSON.stringify({
                userMessage: input.userMessage,
                viewport: input.viewport,
                existingShapes: input.existingShapes,
                recentActions: input.recentActions ?? [],
            }),
        },
    ];

    // 4️⃣ Call Gemini
    const res = await llm.invoke(messages);

    const raw = res.content as string;

    // 5️⃣ Strip ```json fences
    const cleaned = extractJson(raw);

    let parsed;
    try {
        parsed = JSON.parse(cleaned);
    } catch (err) {
        console.error("❌ RAW GEMINI OUTPUT:\n", raw);
        throw new Error("Gemini returned invalid JSON");
    }

    console.log("Parsed JSON before Zod:", JSON.stringify(parsed, null, 2));

    return AgentOutputSchema.parse(parsed);
}
