import { ArrowRight } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";
import { SectionEyebrow } from "../../../../components/motion/SectionEyebrow";

const problems = [
  {
    number: "01",
    title: "Your website looks outdated",
    description:
      "First impressions matter. A dated layout makes a capable business look harder to trust.",
  },
  {
    number: "02",
    title: "Visitors do not know what to do next",
    description:
      "Without one clear call to action, people read a little and leave without reaching out.",
  },
  {
    number: "03",
    title: "You get traffic, but few enquiries",
    description:
      "People visit your site, yet the phone stays quiet and your inbox stays empty.",
  },
  {
    number: "04",
    title: "Leads are handled manually",
    description:
      "Details get copied by hand between emails, spreadsheets, and calendars every day.",
  },
  {
    number: "05",
    title: "Follow-ups are inconsistent",
    description:
      "When work gets busy, warm enquiries wait too long for a reply or go elsewhere.",
  },
  {
    number: "06",
    title: "Bookings and enquiries slip through",
    description:
      "Missed calls, after-hours questions, and scattered messages quietly cost you customers.",
  },
  {
    number: "07",
    title: "Repetitive tasks eat up your week",
    description:
      "Routine admin, scheduling, and reminders pull you away from serving customers.",
  },
];

export const ProblemSection = (): JSX.Element => {
  return (
    <section
      id="problems"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow label="Common Problems" />

        <Reveal className="max-w-2xl" delay={60}>
          <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
            Your website should do more than look professional.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            Most business websites are built like an online brochure instead of a tool
            that brings in enquiries. Sound familiar?
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <Reveal
              key={problem.number}
              delay={(index % 3) * 65}
              className="h-full"
            >
              <div className="h-full border border-zinc-900 bg-zinc-950/60 p-6 transition-colors hover:border-zinc-700">
                <div className="font-mono text-xs text-zinc-500">{problem.number}</div>
                <h3 className="mt-3 text-lg font-semibold text-zinc-100">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {problem.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10" delay={100}>
          <a
            href="#contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <span>Tell me which of these fits your business</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
};
