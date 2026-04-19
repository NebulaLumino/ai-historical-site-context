import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  return new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.OPENAI_API_KEY ?? "sk-dummy",
  });
}

export async function POST(req: NextRequest) {
  try {
    const { siteName, depthLevel, visitOrder } = await req.json();

    const depthInstruction = depthLevel === "academic"
      ? "Use scholarly citations and technical terminology. Include references to primary sources where relevant."
      : depthLevel === "expert"
      ? "Use detailed historical terminology and specific dates. Reference architectural styles, dynasties, and scholarly debates."
      : "Use engaging storytelling accessible to a general audience. Avoid jargon.";

    const prompt = `You are an AI historical context builder for travel destinations. Provide rich historical narratives for ${siteName}.

Details:
- Historical Site: ${siteName}
- Depth Level: ${depthLevel}
- Visit Order: ${visitOrder} (before = read context before visiting, after = deepen understanding after visiting)

${depthInstruction}

Provide a comprehensive historical guide:
1. Narrative history of ${siteName}: who built it, when, why, and the civilization/culture behind it
2. Key historical figures associated with the site (builders, rulers, visitors, restorers)
3. Major events that took place at or shaped ${siteName} over time
4. How ${siteName} fits into broader regional and world history context
5. Architectural/style significance and influences from other traditions
6. What to look for during a ${visitOrder} visit (hidden details, inscriptions, architectural features)
7. Myths, legends, and popular misconceptions about ${siteName} vs. what historians actually know
8. Recommended further reading and documentaries for ${depthLevel} understanding

Format with markdown, section headers, and bullet points.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
