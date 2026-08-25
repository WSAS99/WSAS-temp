export const QuoteSection = (): JSX.Element => {
  return (
    <section className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-12 flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-zinc-800" />
          <span className="font-mono text-xs tracking-wider text-zinc-600">
            // Principle
          </span>
          <div className="h-px w-16 bg-zinc-800" />
        </div>

        <blockquote className="text-balance text-2xl font-medium leading-relaxed text-zinc-200 sm:text-3xl lg:text-4xl lg:leading-relaxed">
          Operational efficiency isn't about working harder — it's about
          building systems that work for you. AI scales what's possible;
          automation makes it inevitable.
        </blockquote>

        <footer className="mt-10 flex items-center justify-center gap-3">
          <div className="h-px w-8 bg-zinc-800" />
          <cite className="font-mono text-sm not-italic text-zinc-500">
            William Sanday // AI Automation Specialist
          </cite>
          <div className="h-px w-8 bg-zinc-800" />
        </footer>
      </div>
    </section>
  );
};
