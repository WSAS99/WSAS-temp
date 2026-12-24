import { ArrowRight } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";
import { SectionEyebrow } from "../../../../components/motion/SectionEyebrow";

const steps = [
  {
    step: "Step 1",
    title: "Improve the website",
    description:
      "Make it clear what you offer and guide visitors toward calling, booking, or enquiring.",
  },
  {
    step: "Step 2",
    title: "Capture and organize leads",
    description:
      "Send every enquiry into one organized place so nothing sits buried in an inbox.",
  },
  {
    step: "Step 3",
    title: "Automate follow-up",
    description:
      "Reply promptly with confirmations and reminders so interested customers stay warm.",
  },
  {
    step: "Step 4",
    title: "Connect the tools you already use",
    description:
      "Link your website with your calendar, email, spreadsheets, or CRM.",
  },
  {
    step: "Step 5",
    title: "Build custom systems as you grow",
    description:
      "Add dashboards, assistants, and internal workflows when they solve a real bottleneck.",
  },
];

const possibleSystems = [
  "CRM setup",
  "Lead capture",
  "Email and SMS follow-up",
  "Booking workflows",
  "Dashboards",
  "Internal notifications",
  "Chat assistants",
  "Booking agents",
  "Custom business workflows",
];

export const PathwaySection = (): JSX.Element => {
  return (
    <section
      id="pathway"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow label="Growth Pathway" />

        <Reveal className="max-w-3xl" delay={60}>
          <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
            Once your website works, we can automate what happens next.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            You do not need to buy everything at once. Start with the website fix that
            matters most right now, then add automation step by step as your business
            grows.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((item, index) => (
            <Reveal
              key={item.step}
              as="li"
              delay={index * 60}
              className="flex flex-col border border-zinc-900 bg-zinc-950/60 p-5"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                {item.step}
              </span>
              <h3 className="mt-2 text-base font-semibold text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={120} className="mt-8 border border-zinc-900 bg-zinc-950/40 p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Systems we can add when you are ready
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {possibleSystems.map((system) => (
                  <span
                    key={system}
                    className="border border-zinc-800 bg-black px-3 py-1.5 text-sm text-zinc-200"
                  >
                    {system}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
            >
              <span>Discuss your next step</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
