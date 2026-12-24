import { ArrowRight, Globe, Inbox, Workflow } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";
import { SectionEyebrow } from "../../../../components/motion/SectionEyebrow";

const services = [
  {
    icon: Globe,
    number: "01",
    title: "Website Building & Restructuring",
    description:
      "Websites designed around a clear business goal and a strong customer journey.",
    points: [
      "New websites or restructured existing sites",
      "Clear copy focused on calls, bookings, or enquiries",
      "Mobile-first layouts built for speed and clarity",
    ],
  },
  {
    icon: Inbox,
    number: "02",
    title: "Lead and Enquiry Systems",
    description:
      "Forms, booking flows, CRM connections and follow-up systems that help businesses respond faster.",
    points: [
      "Enquiry forms and appointment booking flows",
      "Simple CRM setup so every lead is tracked",
      "Automated email and SMS follow-up",
    ],
  },
  {
    icon: Workflow,
    number: "03",
    title: "Business Automation",
    description:
      "Workflows, dashboards, chat agents and custom tools that reduce repetitive work.",
    points: [
      "Automated workflows connecting your existing tools",
      "Internal dashboards and team notifications",
      "Chat and booking agents for routine customer questions",
    ],
  },
];

export const ServicesSection = (): JSX.Element => {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionEyebrow label="Services" />

        <Reveal className="max-w-2xl" delay={60}>
          <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
            Three straightforward ways I can help your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            Start with the foundation. Your website. Or connect the enquiry and automation
            systems you need behind it.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.number}
                as="article"
                delay={index * 70}
                className="flex flex-col border border-zinc-900 bg-zinc-950/60 p-6 sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-zinc-800 bg-black">
                    <Icon className="h-5 w-5 text-zinc-200" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {service.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-zinc-100">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-zinc-900 pt-5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-zinc-500" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10" delay={100}>
          <a
            href="#contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 bg-zinc-100 px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            <span>Discuss what fits your business</span>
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
