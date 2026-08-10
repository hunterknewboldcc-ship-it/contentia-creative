import type { NextRequest } from "next/server";

const knowledgeBase = [
  {
    keywords: ["services", "what do you do", "offer"],
    answer: "Contentia Creative builds Astro websites, Shopify / e-commerce pages, branding systems, SEO foundations, and AI automation workflows.",
  },
  {
    keywords: ["lighthouse", "speed", "performance"],
    answer: "The goal is 100/100 Lighthouse scores and a homepage that loads fast without extra client-side JS.",
  },
  {
    keywords: ["restaurant", "hospitality", "menu"],
    answer: "Restaurant sites should make hours, menu, reservations, and trust signals obvious within the first scroll.",
  },
  {
    keywords: ["shopify", "ecommerce", "store"],
    answer: "Shopify work focuses on cleaner product pages, faster browsing, and a more direct path to checkout.",
  },
  {
    keywords: ["seo", "local", "search"],
    answer: "SEO starts with clear structure, strong page intent, and location signals that match how people search.",
  },
  {
    keywords: ["ai", "automation", "workflow"],
    answer: "AI Automation is for reducing repetitive work and making the client process faster without adding complexity.",
  },
  {
    keywords: ["book a call", "contact", "talk"],
    answer: "If the fit is good, book a call and I’ll walk through the site, the gap, and the fastest route forward.",
  },
];

function getRelevantContext(query: string) {
  const normalized = query.toLowerCase();
  const matches = knowledgeBase.filter((item) => item.keywords.some((keyword) => normalized.includes(keyword)));

  return matches.length > 0 ? matches.map((item) => item.answer).join(" ") : knowledgeBase.map((item) => item.answer).join(" ");
}

export async function POST(request: NextRequest) {
  const { message } = (await request.json()) as { message?: string };

  if (!message || !message.trim()) {
    return Response.json({ error: "Missing message." }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        reply: "Set OPENROUTER_API_KEY in your .env file to enable the live concierge.",
      },
      { status: 200 },
    );
  }

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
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
            "You are the Contentia Creative concierge. Answer in one to three short sentences. Stay specific, practical, and concise. Use only the provided knowledge base and avoid inventing services or pricing.",
        },
        {
          role: "system",
          content: `Knowledge base: ${getRelevantContext(message)}`,
        },
        {
          role: "user",
          content: message.trim(),
        },
      ],
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    return Response.json({ error: "Unable to generate a concierge reply." }, { status: 502 });
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content;

  return Response.json({
    reply: typeof reply === "string" && reply.trim().length > 0 ? reply.trim() : "I can help with web design, Shopify / e-commerce, branding, SEO, AI automation, or booking a call.",
  });
}
