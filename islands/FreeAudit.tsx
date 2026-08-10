import { useMemo, useState } from "react";

type Scorecard = {
  performance: number;
  seo: number;
  accessibility: number;
};

type AuditResponse = {
  scorecard: Scorecard;
  summary: string;
  ctaUrl: string;
};

const initialScorecard: Scorecard = {
  performance: 0,
  seo: 0,
  accessibility: 0,
};

export default function FreeAudit() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [scorecard, setScorecard] = useState<Scorecard>(initialScorecard);
  const [ctaUrl, setCtaUrl] = useState("/contact#book-a-call");

  const canSubmit = useMemo(() => {
    try {
      return Boolean(new URL(url));
    } catch {
      return false;
    }
  }, [url]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error("Audit request failed.");
      }

      const data = (await response.json()) as AuditResponse;
      setScorecard(data.scorecard);
      setSummary(data.summary);
      setCtaUrl(data.ctaUrl);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-[2rem] border border-ink/10 bg-paper p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-grey">Free Audit</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">Check a page before you book time.</h2>
            <p className="mt-4 text-sm font-light leading-7 text-grey">
              Paste a public URL. I’ll return a quick scorecard for performance, SEO, and accessibility, then point you to the next step.
            </p>
          </div>

          <label className="grid gap-2 text-sm font-bold text-ink" htmlFor="free-audit-url">
            Page URL
            <input
              id="free-audit-url"
              name="url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com"
              className="rounded-xl border border-ink/10 px-4 py-3 text-sm font-light outline-none focus:border-accent"
            />
          </label>

          <button
            type="submit"
            disabled={!canSubmit || loading}
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Running audit..." : "Run Free Audit"}
          </button>

          {error ? <p className="text-sm font-light text-red-600">{error}</p> : null}
        </form>

        <aside className="rounded-[1.5rem] border border-ink/10 bg-ink p-6 text-paper">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-paper/70">Scorecard</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <ScoreCell label="Performance" value={scorecard.performance} />
            <ScoreCell label="SEO" value={scorecard.seo} />
            <ScoreCell label="Accessibility" value={scorecard.accessibility} />
          </div>

          <div className="mt-6 rounded-2xl border border-paper/10 bg-paper/5 p-4">
            <p className="text-sm font-light leading-7 text-paper/80">
              {summary ?? "Run an audit to see the first pass scorecard and next-step recommendation."}
            </p>
          </div>

          <a
            href={ctaUrl}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-paper px-6 py-3 text-sm font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Book a Call to Fix Issues
          </a>
        </aside>
      </div>
    </section>
  );
}

function ScoreCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-paper/10 bg-paper/5 p-4 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-paper/60">{label}</p>
      <p className="mt-3 text-4xl font-bold leading-none text-paper">{value}</p>
    </div>
  );
}
