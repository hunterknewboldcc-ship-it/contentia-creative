"use client";

import { FormEvent, useMemo, useState } from "react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

const starterQuestions = [
  "What do you build?",
  "How do you keep sites fast?",
  "Do you work on Shopify stores?",
  "How does AI Automation help clients?",
];

const defaultAnswer =
  "I can help with web design, Shopify / e-commerce, branding, SEO, AI automation, or booking a call if you want to talk through a project.";

export default function ConciergePanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Ask me a quick question about Contentia Creative.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestedQuestions = useMemo(() => starterQuestions, []);

  async function submitQuery(query: string) {
    const trimmed = query.trim();

    if (!trimmed) {
      return;
    }

    setMessages((current) => [
      ...current,
      { role: "user", text: trimmed },
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/concierge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        throw new Error("Unable to load a reply.");
      }

      const data = (await response.json()) as { reply?: string };

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: data.reply ?? defaultAnswer,
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: defaultAnswer,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuery(input);
  }

  return (
    <div className="rounded-[1.5rem] border border-ink/10 bg-ink p-5 text-paper md:p-6">
      <div className="flex flex-col gap-5">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-paper/60">Live concierge</p>
          <div className="space-y-3 rounded-2xl border border-paper/10 bg-paper/5 p-4">
            <div className="max-h-72 space-y-3 overflow-auto pr-1" aria-live="polite">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={message.role === "user" ? "ml-auto max-w-[85%] rounded-2xl bg-paper px-4 py-3 text-sm text-ink" : "max-w-[85%] rounded-2xl border border-paper/10 bg-ink/40 px-4 py-3 text-sm text-paper/90"}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => submitQuery(question)}
                  className="rounded-full border border-paper/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-paper/80 transition-colors hover:bg-paper/10"
                >
                  {question}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-3">
              <label className="sr-only" htmlFor="concierge-input">
                Ask a question
              </label>
              <input
                id="concierge-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about services, speed, SEO, or automation"
                className="min-w-0 flex-1 rounded-full border border-paper/10 bg-paper/5 px-4 py-3 text-sm text-paper outline-none placeholder:text-paper/40 focus:border-paper/30"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-paper px-5 py-3 text-sm font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5"
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>

        <a
          href="/contact#book-a-call"
          className="inline-flex w-fit items-center justify-center rounded-full border border-paper/15 px-6 py-3 text-sm font-bold text-paper transition-colors hover:bg-paper/10"
        >
          Book a Call to fix the gaps
        </a>
      </div>
    </div>
  );
}
