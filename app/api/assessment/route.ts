import { NextResponse } from 'next/server';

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

        // Make request to local Ollama instance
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
                    temperature: 0.2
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
        console.error("Assessment API routing error:", error);
        return NextResponse.json(
            { error: "Failed to perform assessment. Ensure Ollama is running locally with llama3.2 model." },
            { status: 500 }
        );
    }
}
