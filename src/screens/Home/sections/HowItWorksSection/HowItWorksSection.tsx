import { Calendar } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";
import { SectionEyebrow } from "../../../../components/motion/SectionEyebrow";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We clarify your business, audience, current problems and desired outcome.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify the website improvements or system that will create the most value first.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "I create or restructure the website and systems around your specific goal.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We review what is working and identify useful automation opportunities over time.",
  },
];

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow label="How It Works" />

        <Reveal className="max-w-2xl" delay={60}>
          <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
            A clear four-step process from first call to launch.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            No long technical discovery decks or confusing jargon. Just a focused path
            to getting your website and systems working properly.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              delay={index * 65}
              className="border border-zinc-900 bg-zinc-950/60 p-6"
            >
              <span className="font-mono text-xs text-zinc-400">
                {step.number}
              </span>
              <h3 className="mt-3 text-xl font-semibold text-zinc-100">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10" delay={100}>
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book a free discovery call</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
};
