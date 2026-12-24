import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";
import { SectionEyebrow } from "../../../../components/motion/SectionEyebrow";

const faqs = [
  {
    question: "Do I need a completely new website?",
    answer:
      "Not always. Sometimes your business needs a new build, and other times your existing website just needs clearer messaging, better structure, and a stronger path to enquiry. We look at what you already have before recommending either option.",
  },
  {
    question: "Can you improve my existing website?",
    answer:
      "Yes. Website restructuring is a big part of what I do - updating layouts, clarifying what you offer, improving mobile usability, and making it obvious how visitors can call, book, or enquire.",
  },
  {
    question: "What if I do not know what automation I need?",
    answer:
      "That is completely fine. You do not need to arrive with a technical plan. On a discovery call, we look at how enquiries currently come in and where time is being lost, then identify the simplest next step.",
  },
  {
    question: "Can you work with my existing tools?",
    answer:
      "In most cases, yes. Whether you already rely on email, calendars, spreadsheets, booking tools, or a CRM, we aim to connect and simplify what you already use rather than forcing unnecessary new software.",
  },
  {
    question: "Do I need to be in Fiji?",
    answer:
      "No. While I am based in Fiji, I work remotely with businesses worldwide. Everything from discovery calls to website builds and system setups can be handled online.",
  },
  {
    question: "How much does a website project cost?",
    answer:
      "Project cost depends on what your business needs. Whether it is restructuring a few key pages, building a full website from scratch, or connecting booking and CRM workflows. After a short chat about your goals, I give you a clear, fixed scope and quote before any work begins.",
  },
  {
    question: "Can we start with a small project?",
    answer:
      "Yes. Starting with your website or one specific bottleneck, such as fixing your enquiry flow or connecting a booking calendar, is often the smartest way to begin before adding anything else.",
  },
  {
    question: "What happens after the website is finished?",
    answer:
      "Once your website is live, we review how visitors are using it and whether there are practical ways to save time behind the scenes, such as automated follow-ups, lead tracking, or booking workflows, only if and when they make sense for you.",
  },
  {
    question: "Can you help with bookings, forms or CRM systems?",
    answer:
      "Yes. Setting up enquiry forms, appointment booking flows, CRM pipelines, and automated confirmations is a core part of connecting your website to the rest of your business.",
  },
];

export const FaqSection = (): JSX.Element => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionEyebrow label="FAQ" />

        <Reveal delay={60}>
          <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
            Common questions before getting started.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            Clear answers on how projects work, starting small, and how automation fits in.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10 divide-y divide-zinc-900 border border-zinc-900 bg-zinc-950/50">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(index)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-zinc-950 sm:px-6 sm:py-5"
                  >
                    <span className="text-base font-medium text-zinc-100">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-zinc-100" : ""
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 pt-1 text-sm leading-relaxed text-zinc-300 sm:px-6 sm:pb-6 sm:text-base"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="mt-10" delay={100}>
          <a
            href="#contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <span>Have a different question? Ask me directly</span>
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
