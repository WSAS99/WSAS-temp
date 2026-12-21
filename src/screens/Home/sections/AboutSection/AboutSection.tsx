import { ArrowRight, Globe, Mail, Phone } from "lucide-react";

const trustPoints = [
  {
    title: "Direct communication",
    description: "You work straight with me—no account managers or handoffs.",
  },
  {
    title: "Clear process",
    description: "Defined scope, plain explanations, and practical milestones.",
  },
  {
    title: "Practical solutions",
    description: "Built around what actually brings in enquiries and saves time.",
  },
  {
    title: "No unnecessary complexity",
    description: "Tools and pages your team can understand and use easily.",
  },
  {
    title: "Personal involvement",
    description: "I plan, build, and test every project personally.",
  },
  {
    title: "Focus on business outcomes",
    description: "Designed around calls, bookings, and customer action.",
  },
];

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "william@williamsandayautomation.com",
    href: "mailto:william@williamsandayautomation.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+679 2383 545",
    href: "tel:+6792383545",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.williamsandayautomation.com",
    href: "https://www.williamsandayautomation.com",
  },
];

export const AboutSection = (): JSX.Element => {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            About
          </span>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
              Direct, hands-on support built around your business.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-300">
              I work directly with business owners to improve the systems that help
              their business grow. Every project is approached practically: identify the
              biggest problem, build the right solution, and improve from there.
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              William Sanday Automation Solutions is an independent, founder-led business
              based in Fiji. Because I am building this practice carefully with each
              project, your website or system gets my direct attention from our first
              conversation through to launch—not a junior team or a generic template.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div
                  key={point.title}
                  className="border border-zinc-900 bg-zinc-950/60 p-4"
                >
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-700 bg-zinc-950 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
              >
                <span>Start a conversation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border border-zinc-900 bg-zinc-950/60 p-6 sm:p-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Direct Contact Details
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Prefer to reach out directly? Use the email or phone number below to
                message or call William.
              </p>

              <div className="mt-6 space-y-px border border-zinc-900 bg-zinc-900">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="group flex min-h-[64px] items-center gap-4 bg-black p-4 transition-colors hover:bg-zinc-950"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-800 transition-colors group-hover:border-zinc-600">
                        <Icon className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                          {detail.label}
                        </div>
                        <div className="mt-0.5 break-all text-sm text-zinc-200 group-hover:text-white">
                          {detail.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-zinc-900 pt-5">
              <p className="font-mono text-xs leading-relaxed text-zinc-400">
                Based in Fiji · Working with businesses remotely across time zones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
