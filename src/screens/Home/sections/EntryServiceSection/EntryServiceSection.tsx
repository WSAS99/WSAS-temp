import { ArrowRight, Check } from "lucide-react";

const primaryGoals = [
  "Generate enquiries",
  "Book appointments",
  "Receive phone calls",
  "Sell products",
  "Capture applications",
  "Get quote requests",
  "Encourage consultations",
];

export const EntryServiceSection = (): JSX.Element => {
  return (
    <section
      id="website-restructuring"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Primary Offer
          </span>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          <div>
            <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
              Start with a website built around your business goal.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-300">
              Website building and restructuring is where we begin. Before automating
              anything behind the scenes, your website needs clear messaging and a
              simple path for customers to take action.
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Every project starts by understanding your business, your audience, and
              the single action that matters most to your growth, whether that is a new
              build or a practical restructure of your current site.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-zinc-100 px-7 py-3.5 text-base font-semibold text-black transition-colors hover:bg-white sm:w-auto"
              >
                <span>Improve my website</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Built around the action your business needs
            </h3>
            <ul className="mt-5 space-y-3">
              {primaryGoals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-center gap-3 border-b border-zinc-900 pb-3 text-base text-zinc-200 last:border-b-0 last:pb-0"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-zinc-700 bg-black">
                    <Check className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
