import { Mail, Phone, Globe, ArrowRight } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "william@williamsandayautomation.com",
  },
  {
    icon: Phone,
    label: "Mobile",
    value: "+679 2383 545",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.williamsandayautomation.com",
  },
];

export const AboutSection = (): JSX.Element => {
  return (
    <section
      id="about"
      className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-center gap-4">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            // About
          </h2>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div className="flex flex-col justify-center">
            <h3 className="text-balance text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl lg:text-5xl">
              AI Automation Specialist for Personal Injury & Legal Intake
            </h3>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
              William Sanday builds automated intake and lead response systems specifically
              for personal injury and legal firms - systems designed to capture and qualify
              potential clients before they call the next firm on the list.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              Right now that means working with a limited number of firms at a time. No account
              managers, no junior staff, no handoffs. Every build goes through William directly,
              start to finish.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-500">
              William Sanday has an educational background in Law and Economics.
              Every project starts with a focused intake audit and a low-risk prototype website,
              learning how your specific firm operates before committing to a full build.
              Based in Fiji, currently taking on a limited number of PI and legal firms.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-px border border-zinc-900 bg-zinc-900">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <div
                  key={detail.label}
                  className="group flex items-center gap-4 bg-black p-6 transition-colors hover:bg-zinc-950"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-zinc-800 transition-colors group-hover:border-zinc-600">
                    <Icon className="h-5 w-5 text-zinc-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs tracking-wider text-zinc-600">
                      {detail.label} //
                    </div>
                    <div className="mt-1 truncate text-sm text-zinc-300">
                      {detail.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
