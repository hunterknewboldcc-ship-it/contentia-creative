"use client";

import { lazy, Suspense, useState } from "react";

const ConciergePanel = lazy(() => import("./ConciergePanel"));

export default function Concierge() {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-[2rem] border border-ink/10 bg-paper p-6 md:p-8">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-grey">AI Automation Proof of Concept</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">Ask the concierge a basic question.</h2>
          <p className="mt-4 max-w-2xl text-sm font-light leading-7 text-grey">
            This widget uses a small static knowledge base to answer common questions about Contentia Creative without any external API dependency.
          </p>
        </div>

        {!open ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex w-fit items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Open concierge
          </button>
        ) : (
          <Suspense
            fallback={
              <div className="rounded-[1.5rem] border border-ink/10 bg-ink px-6 py-10 text-paper">
                Loading concierge...
              </div>
            }
          >
            <ConciergePanel />
          </Suspense>
        )}
      </div>
    </section>
  );
}
