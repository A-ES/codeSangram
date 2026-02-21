import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const data = await req.json();

        const prompt = `
You are an expert startup advisor and VC investor.
Analyze the following startup idea realistically and critically.

Startup Name: ${data.startupName}
Problem: ${data.problem}
Solution: ${data.solution}
Target Market: ${data.targetMarket}
Revenue Model: ${data.revenueModel}

Reply ONLY with a JSON object. Ensure the format is strictly a JSON object with no markdown wrappers or extra text.
The JSON object must have exactly these keys:
{
  "score": a number from 0 to 100 representing the readiness score of the startup,
  "summary": a brief 2-3 sentence overview of your analysis and the core strengths/weaknesses,
  "risks": an array of 3 strings listing the most critical potential risks,
  "suggestions": an array of 3 strings listing actionable next steps or pivot suggestions for better funding chances
}
`;

        const resultJSON = await generateJSON(prompt);
        return NextResponse.json(resultJSON);
    } catch (error: unknown) {
        console.error("Assessment API routing error:", error);
        return NextResponse.json(
            { error: "Failed to perform assessment. Please try again." },
            { status: 500 }
        );
    }
}
