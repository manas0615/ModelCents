export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 py-16 sm:px-10">
      <section className="rounded-2xl border border-[#101B2D]/10 bg-white p-8 shadow-sm sm:p-12">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-[#101B2D] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F3F6FA]">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#45D6A3]"
          />
          <span>ModelCents</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#101B2D] sm:text-5xl">
          ModelCents
        </h1>

        <p className="mt-3 text-lg font-semibold text-[#0F766E] sm:text-xl">
          Spend smarter on every token.
        </p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
          ModelCents is a free LLM workload cost-intelligence application. It
          helps engineering teams analyze token usage across providers, compare
          quality-compatible model alternatives, and estimate potential savings
          using published pricing and explicit assumptions.
        </p>

        <div className="mt-8 rounded-xl border border-[#101B2D]/10 bg-[#F3F6FA] px-4 py-3 text-sm text-[#475569]">
          <span className="font-medium text-[#101B2D]">Foundation scaffold:</span>{" "}
          Application shell ready. Workload intake, deterministic cost engine,
          and reporting modules will be added in subsequent milestones.
        </div>
      </section>
    </main>
  );
}
