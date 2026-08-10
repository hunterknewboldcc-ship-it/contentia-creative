import Concierge from "../Concierge";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24 text-ink">
      <p className="text-sm font-light uppercase tracking-[0.2em] text-grey">Next.js island workspace</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
        Concierge proof of concept.
      </h1>
      <p className="mt-5 max-w-2xl text-lg font-light leading-8 text-grey">
        This island answers basic questions from a static knowledge base and only loads the chat UI when you open it.
      </p>
      <div className="mt-10">
        <Concierge />
      </div>
    </main>
  );
}
