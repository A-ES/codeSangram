import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const data = await req.json();

        const prompt = `
You are an expert startup advisor and VC investor.
Based on the following startup idea, generate a detailed 4-phase implementation roadmap.

Startup Name: ${data.startupName}
Problem: ${data.problem}
Solution: ${data.solution}
Target Market: ${data.targetMarket}
Revenue Model: ${data.revenueModel}

Reply ONLY with a JSON object representing the 4 phases. Ensure the format is strictly a JSON object with no markdown wrappers or extra text.
The JSON object must have a "phases" array containing exactly 4 objects. Each object must have:
{
  "id": number (1 to 4),
  "title": a short punchy title for the phase (e.g., "Ideation & Validation", "MVP Build", etc.),
  "description": a 1-2 sentence description of the main goal of this phase,
  "steps": an array of 3 actionable, specific string steps to execute during this phase
}
`;

        const resultJSON = await generateJSON<{ phases: unknown[] }>(prompt);
        return NextResponse.json(resultJSON);
    } catch (error: unknown) {
        console.error("Pathway API routing error:", error);
        return NextResponse.json(
            { error: "Failed to generate pathway. Please try again." },
            { status: 500 }
        );
    }
}
