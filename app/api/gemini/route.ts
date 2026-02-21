import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { getAvailableModelName, getAvailableModelNames, is429Error, clearModelCache } from "@/lib/gemini";

// Gemini API: https://ai.google.dev/gemini-api
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined in environment variables");
}

const genAI = new GoogleGenerativeAI(apiKey);

const RATE_LIMIT_MESSAGE =
  "Rate limit reached. The free tier allows limited requests per day. Try again in a few minutes or check your quota: https://ai.google.dev/gemini-api/docs/rate-limits";

function buildSystemInstruction(userContext: Record<string, unknown> | null): string | undefined {
  if (!userContext || Object.keys(userContext).length === 0) return undefined;
  return `You are an AI Startup Mentor coaching this founder. Use the following context about their startup to give relevant, personalized advice. Reference their idea, readiness score, risks, and roadmap when helpful.

STARTUP CONTEXT:
${JSON.stringify(userContext, null, 2)}

Coach them in a warm, direct way. Suggest next steps tied to their assessment and pathway when relevant.`;
}

async function tryWithModel(
  modelName: string,
  message: string,
  chatHistory: { role: string; parts: { text: string }[] }[],
  systemInstruction: string | undefined
): Promise<{ text: string } | { error: unknown }> {
  try {
    const model = genAI.getGenerativeModel({
      model: modelName,
      systemInstruction: systemInstruction ?? undefined,
      generationConfig: { maxOutputTokens: 1000 },
    });
    const chat = model.startChat({ history: chatHistory });
    const result = await chat.sendMessage(message);
    const response = result.response;
    let text: string;
    try {
      text = response.text();
    } catch {
      return { error: new Error("Empty or blocked response") };
    }
    if (typeof text !== "string" || !text.trim()) {
      return { error: new Error("Empty response") };
    }
    return { text };
  } catch (err) {
    return { error: err };
  }
}

export async function POST(req: Request) {
  try {
    const { message, history, userContext } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const rawHistory = history || [];
    let start = 0;
    while (start < rawHistory.length && rawHistory[start]?.role === "model") {
      start++;
    }
    const chatHistory = rawHistory.slice(start);
    const systemInstruction = buildSystemInstruction(userContext ?? null);

    let modelName = await getAvailableModelName();
    let result = await tryWithModel(modelName, message, chatHistory, systemInstruction);

    if ("text" in result) {
      return NextResponse.json({ response: result.text });
    }

    if (is429Error(result.error)) {
      clearModelCache();
      const allModels = await getAvailableModelNames();
      const otherModels = allModels.filter((m) => m !== modelName);
      for (const nextModel of otherModels) {
        result = await tryWithModel(nextModel, message, chatHistory, systemInstruction);
        if ("text" in result) {
          return NextResponse.json({ response: result.text });
        }
        if (!is429Error(result.error)) {
          break;
        }
      }
      return NextResponse.json(
        { error: RATE_LIMIT_MESSAGE },
        { status: 429 }
      );
    }

    console.error("Error communicating with Gemini API:", result.error);
    const errorMessage = result.error instanceof Error ? result.error.message : "Failed to generate response";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  } catch (error) {
    console.error("Error in Gemini route:", error);
    const message = error instanceof Error ? error.message : "Failed to generate response";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
