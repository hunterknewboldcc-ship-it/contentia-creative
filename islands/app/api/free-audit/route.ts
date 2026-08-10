import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { url } = (await request.json()) as { url?: string };

  if (!url) {
    return Response.json({ error: "Missing URL." }, { status: 400 });
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(url);
  } catch {
    return Response.json({ error: "Invalid URL." }, { status: 400 });
  }

  const pageSpeedEndpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  pageSpeedEndpoint.searchParams.set("url", parsedUrl.toString());
  pageSpeedEndpoint.searchParams.set("strategy", "mobile");

  const pageSpeedResponse = await fetch(pageSpeedEndpoint.toString(), { cache: "no-store" });

  if (!pageSpeedResponse.ok) {
    return Response.json({ error: "Unable to fetch audit data." }, { status: 502 });
  }

  const data = await pageSpeedResponse.json();
  const lighthouse = data.lighthouseResult;

  const scorecard = {
    performance: Math.round((lighthouse?.categories?.performance?.score ?? 0) * 100),
    seo: Math.round((lighthouse?.categories?.seo?.score ?? 0) * 100),
    accessibility: Math.round((lighthouse?.categories?.accessibility?.score ?? 0) * 100),
  };

  const openRouterKey = process.env.OPENROUTER_API_KEY;

  if (!openRouterKey) {
    return Response.json({
      scorecard,
      summary: `Audit complete for ${parsedUrl.hostname}. Performance, SEO, and accessibility are now visible in one quick snapshot.`,
      ctaUrl: "/contact#book-a-call",
    });
  }

  const openRouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${openRouterKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://contentiacreative.com",
      "X-OpenRouter-Title": "Contentia Creative",
    },
    body: JSON.stringify({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content:
            "You are a concise website auditor. Write one short, direct sentence that explains the biggest opportunity and ends with a call to book a call.",
        },
        {
          role: "user",
          content: `Audit data for ${parsedUrl.hostname}: performance ${scorecard.performance}/100, SEO ${scorecard.seo}/100, accessibility ${scorecard.accessibility}/100. Give a short client-facing summary.`,
        },
      ],
      temperature: 0.2,
    }),
  });

  let summary = `Audit complete for ${parsedUrl.hostname}. Performance, SEO, and accessibility are now visible in one quick snapshot.`;

  if (openRouterResponse.ok) {
    const openRouterData = await openRouterResponse.json();
    const text = openRouterData?.choices?.[0]?.message?.content;

    if (typeof text === "string" && text.trim().length > 0) {
      summary = text.trim();
    }
  }

  return Response.json({
    scorecard,
    summary,
    ctaUrl: "/contact#book-a-call",
  });
}
