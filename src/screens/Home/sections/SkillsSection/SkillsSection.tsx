import { Globe, Zap, MessageSquare } from "lucide-react";

const offerings = [
  {
    icon: Globe,
    number: "01",
    title: "Legal Intake Prototype Website",
    description:
      "A fast, no-obligation prototype of what your firm's intake experience could look like - built to show the approach before any commitment is made.",
    features: [
      "Built for speed and clarity",
      "Designed around a single clear next step",
      "Shows exactly how the system would work for your firm",
    ],
  },
  {
    icon: Zap,
    number: "02",
    title: "24/7 Speed-to-Lead Response",
    description:
      "Automated response workflows built so a new inquiry gets a reply the moment it comes in, day or night.",
    features: [
      "Instant SMS and email response",
      "Real-time alerts to your team",
      "Built to close the gap where leads usually go cold",
    ],
  },
  {
    icon: MessageSquare,
    number: "03",
    title: "Conversational Intake Assistant",
    description:
      "A trained AI chat assistant that asks the right qualifying questions, screens for basic fit, and books a call when there's a match.",
    features: [
      "Qualifies leads before they hit your calendar",
      "Handles routine questions automatically",
      "Books calls straight into your schedule",
    ],
  },
];

export const SkillsSection = (): JSX.Element => {
  return (
    <section
      id="offerings"
      className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-center gap-4">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            // Core Offerings
          </h2>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <h3 className="mb-16 max-w-2xl text-balance text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl">
          Three pillars of automation that transform how your business operates.
        </h3>

        <div className="grid gap-px bg-zinc-900 md:grid-cols-3">
          {offerings.map((offering) => {
            const Icon = offering.icon;
            return (
              <div
                key={offering.number}
                className="group relative flex flex-col bg-black p-8 transition-colors hover:bg-zinc-950 lg:p-10"
              >
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center border border-zinc-800 transition-all group-hover:border-zinc-600 group-hover:shadow-[0_0_24px_rgba(255,255,255,0.06)]">
                    <Icon className="h-6 w-6 text-zinc-300" />
                  </div>
                  <span className="font-mono text-sm text-zinc-700">
                    {offering.number}
                  </span>
                </div>

                <h4 className="text-xl font-semibold text-zinc-100">
                  {offering.title}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {offering.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-zinc-900 pt-6">
                  {offering.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-zinc-500"
                    >
                      <span className="font-mono text-xs text-zinc-700">
                        //
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
