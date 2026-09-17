import { Inbox, UserCheck, ShieldCheck, ExternalLink } from "lucide-react";

const solutions = [
  {
    icon: Inbox,
    number: "01",
    title: "Every Lead Gets a Response",
    description:
      "No inquiry sits unanswered. New leads are captured and responded to automatically, so firms stop losing potential clients to slow follow-up.",
    citation: {
      stat: "26% of law firms never respond to online leads at all",
      source: "Hennessey Digital, 2025 Lead Form Response Time Study",
      url: "https://hennessey.com/press/2025-list-of-fastest-responding-personal-injury-firms/",
    },
  },
  {
    icon: UserCheck,
    number: "02",
    title: "Only Qualified Leads Reach You",
    description:
      "Basic screening happens before a lead hits your calendar or inbox, so your time goes to the cases worth taking.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Nothing Falls Through the Cracks",
    description:
      "Missed calls, after-hours inquiries, and routine questions are handled automatically instead of quietly disappearing.",
  },
];

export const ProjectsSection = (): JSX.Element => {
  return (
    <section
      id="what-this-solves"
      className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-center gap-4">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            // What This Solves
          </h2>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <h3 className="mb-16 max-w-2xl text-balance text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl">
          Built for the moments that decide whether a lead becomes a client.
        </h3>

        <div className="grid gap-6 lg:grid-cols-3">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group flex flex-col justify-between border border-zinc-900 bg-zinc-950/50 p-8 transition-all hover:border-zinc-700 hover:bg-zinc-950"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-zinc-800 transition-colors group-hover:border-zinc-600">
                      <Icon className="h-5 w-5 text-zinc-300" />
                    </div>
                    <span className="font-mono text-xs tracking-wider text-zinc-600">
                      {item.number} //
                    </span>
                  </div>

                  <h4 className="text-lg font-semibold text-zinc-100">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                {item.citation && (
                  <div className="mt-6 border-t border-zinc-900 pt-4">
                    <a
                      href={item.citation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/cite inline-flex flex-col gap-1 text-xs text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      <span className="font-medium text-zinc-400 group-hover/cite:text-zinc-200">
                        "{item.citation.stat}"
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-600">
                        {item.citation.source}
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-12 border border-zinc-900 bg-zinc-950/30 p-6 text-center">
          <p className="font-mono text-xs leading-relaxed text-zinc-500 sm:text-sm">
            // Note: Currently building out first client deployments. Every system is tested end to end before it goes live on your firm's intake.
          </p>
        </div>
      </div>
    </section>
  );
};
