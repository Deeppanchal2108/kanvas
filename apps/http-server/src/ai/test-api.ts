import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

export async function testGeminiKey(apiKey: string) {
    try {
        const llm = new ChatGoogleGenerativeAI({
            model: "gemini-2.5-flash",
            temperature: 0,
            apiKey,
        })

        await llm.invoke("ping")
    } catch (err: any) {
        if (err.message?.includes("API key")) {
            throw { status: 401, message: "Invalid Gemini API key" }
        }
        if (err.message?.includes("quota")) {
            throw { status: 429, message: "Gemini quota exceeded" }
        }
        throw { status: 500, message: "Gemini validation failed" }
    }
}
