import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SYSTEM_PROMPT } from "./prompt";
import { prisma } from "@repo/db/client";
import { decrypt } from "../lib/crypto";
import {
    AgentInputSchema,
    AgentOutputSchema,
} from "./schema";

function extractJson(raw: string): string {
    return raw
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/g, "")
        .trim();
}

 export class AgentError extends Error {
    code: string;
    details?: any;

    constructor(code: string, message: string, details?: any) {
        super(message);
        this.code = code;
        this.details = details;
    }
}


export async function runCanvasAgent(rawInput: unknown, userId: string) {
    
    let input;
    try {
        input = AgentInputSchema.parse(rawInput);
    } catch (err) {
        throw new AgentError(
            "INVALID_INPUT",
            "Invalid request payload",
            err
        );
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { geminiKeyEncrypted: true },
    });


    if (!user?.geminiKeyEncrypted) {
        throw new AgentError(
            "NO_API_KEY",
            "Gemini API key not configured"
        );
    }


    const geminiApiKey = decrypt(user.geminiKeyEncrypted);


    const llm = new ChatGoogleGenerativeAI({
        model: "gemini-2.5-flash",
        temperature: 0,
        apiKey: geminiApiKey, 
    });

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


    let res;
    try {
        res = await llm.invoke(messages);
    } catch (err: any) {
        const msg = err?.message?.toLowerCase?.() ?? "";

        if (msg.includes("api key") || msg.includes("permission")) {
            throw new AgentError(
                "INVALID_API_KEY",
                "AI service authentication failed"
            );
        }

        if (msg.includes("quota") || msg.includes("rate")) {
            throw new AgentError(
                "RATE_LIMITED",
                "AI service rate limit exceeded"
            );
        }

        throw new AgentError(
            "LLM_ERROR",
            "AI service unavailable",
            err
        );
    }

    const raw = res.content as string;

    const cleaned = extractJson(raw);

    let parsed;
    try {
        parsed = JSON.parse(cleaned);
    } catch (err) {
        console.error("RAW GEMINI OUTPUT:\n", raw);
        throw new AgentError(
            "INVALID_MODEL_OUTPUT",
            "AI returned malformed output",
            raw
        );

    }

    // console.log("Parsed JSON before Zod:", JSON.stringify(parsed, null, 2));

    try {
        return AgentOutputSchema.parse(parsed);
    } catch (err) {
        throw new AgentError(
            "INVALID_ACTION_SCHEMA",
            "AI output did not match expected action schema",
            err
        );
    }


}
