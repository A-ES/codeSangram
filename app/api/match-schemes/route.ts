import { NextResponse } from "next/server";
import { schemesData } from "@/lib/schemes-data";
import { generateJSON } from "@/lib/gemini";

type StartupProfile = {
  startupName?: string;
  problem?: string;
  solution?: string;
  targetMarket?: string;
  revenueModel?: string;
};

type MatchItem = { index: number; relevanceScore: number; matchReason: string };

export async function POST(req: Request) {
  try {
    const profile = (await req.json()) as StartupProfile;
    const listText = schemesData
      .map(
        (s, i) =>
          `${i}: ${s.title} | ${s.description} | Funding: ${s.funding} | Target: ${s.target}`
      )
      .join("\n");

    const prompt = `You are an expert at matching Indian government schemes to startups.

STARTUP PROFILE:
- Name: ${profile.startupName ?? "Not provided"}
- Problem: ${profile.problem ?? "Not provided"}
- Solution: ${profile.solution ?? "Not provided"}
- Target market: ${profile.targetMarket ?? "Not provided"}
- Revenue model: ${profile.revenueModel ?? "Not provided"}

SCHEMES (index 0 to ${schemesData.length - 1}):
${listText}

Return ONLY a valid JSON array. Each element: {"index": number, "relevanceScore": number 0-100, "matchReason": "one short sentence"}.
Include all ${schemesData.length} indices. No markdown, no trailing commas, no truncated strings.`;

    let items: MatchItem[] = [];
    try {
      const result = await generateJSON<MatchItem[]>(prompt);
      items = Array.isArray(result) ? result : [];
    } catch (parseErr) {
      console.warn("Match schemes: Gemini JSON failed, returning list without scores", parseErr);
    }

    const byIndex = new Map(items.map((r) => [r.index, r]));
    const merged = schemesData.map((scheme, index) => {
      const m = byIndex.get(index);
      return {
        ...scheme,
        relevanceScore: m?.relevanceScore ?? 50,
        matchReason: m?.matchReason ?? "",
      };
    });
    merged.sort((a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0));

    return NextResponse.json({ schemes: merged });
  } catch (err) {
    console.error("Match schemes error:", err);
    return NextResponse.json(
      { error: "Failed to match schemes. Please try again." },
      { status: 500 }
    );
  }
}
