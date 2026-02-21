import { NextResponse } from 'next/server';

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

        const ollamaResponse = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.2',
                prompt: prompt,
                stream: false,
                format: 'json',
                options: {
                    num_ctx: 1024,
                    temperature: 0.3
                }
            }),
        });

        if (!ollamaResponse.ok) {
            throw new Error(`Ollama responded with status: ${ollamaResponse.status}`);
        }

        const ollamaData = await ollamaResponse.json();
        let resultJSON = {};

        try {
            resultJSON = JSON.parse(ollamaData.response);
        } catch (err) {
            console.error("Failed to parse Ollama JSON:", ollamaData.response);
            return NextResponse.json({ error: "Invalid JSON format from Ollama" }, { status: 500 });
        }

        return NextResponse.json(resultJSON);

    } catch (error: any) {
        console.error("Pathway API routing error:", error);
        return NextResponse.json(
            { error: "Failed to generate pathway." },
            { status: 500 }
        );
    }
}
