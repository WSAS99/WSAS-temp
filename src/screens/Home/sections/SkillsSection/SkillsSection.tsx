import { Globe, Zap, MessageSquare, ArrowUpRight } from "lucide-react";

const offerings = [
  {
    icon: Globe,
    number: "01",
    title: "AI Websites",
    description:
      "High-converting, lightning-fast web applications designed for immediate engagement and seamless automated backends.",
    features: ["Lightning-fast performance", "Automated backend systems", "Conversion-optimized design"],
  },
  {
    icon: Zap,
    number: "02",
    title: "24/7 Speed to Lead Response",
    description:
      "Automated immediate-response workflows (SMS, email, instant notifications) ensuring zero missed inbound leads.",
    features: ["Instant SMS + email response", "Real-time lead notifications", "Zero missed opportunities"],
  },
  {
    icon: MessageSquare,
    number: "03",
    title: "Conversational Lead Intake Chatbots",
    description:
      "Custom-trained AI bots that qualify leads, handle inquiry routing, and automatically book calls onto your calendar 24/7.",
    features: ["AI lead qualification", "Smart inquiry routing", "24/7 auto-booking"],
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

                <div className="mt-8 flex items-center gap-2 text-sm text-zinc-600 transition-colors group-hover:text-zinc-300">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
