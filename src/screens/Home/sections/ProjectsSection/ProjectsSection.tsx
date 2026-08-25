import { Workflow, Plug, Bot, ArrowUpRight } from "lucide-react";

const projects = [
  {
    icon: Workflow,
    tag: "n8n / Make",
    title: "Workflow Pipeline Automation",
    description:
      "Multi-step automation pipelines connecting lead capture, CRM enrichment, and instant notification dispatch — built on n8n and Make.",
    metrics: [
      { label: "Response time", value: "< 2 min" },
      { label: "Manual tasks eliminated", value: "12+" },
    ],
    tags: ["n8n", "Make", "Webhooks", "API"],
  },
  {
    icon: Plug,
    tag: "CRM Integration",
    title: "CRM Sync & Lead Routing",
    description:
      "Bi-directional CRM synchronization with intelligent lead scoring, automated assignment rules, and real-time pipeline updates.",
    metrics: [
      { label: "Sync accuracy", value: "99.9%" },
      { label: "Lead routing time", value: "Instant" },
    ],
    tags: ["HubSpot", "GoHighLevel", "REST API", "Supabase"],
  },
  {
    icon: Bot,
    tag: "AI Chatbot",
    title: "Conversational Lead Intake Bot",
    description:
      "Custom-trained AI chatbot handling lead qualification, FAQ responses, and calendar booking — deployed across web and messaging channels.",
    metrics: [
      { label: "Qualification rate", value: "85%" },
      { label: "Availability", value: "24/7" },
    ],
    tags: ["OpenAI", "LangChain", "Calendly", "Twilio"],
  },
];

export const ProjectsSection = (): JSX.Element => {
  return (
    <section
      id="case-studies"
      className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-center gap-4">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            // Case Studies
          </h2>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <h3 className="mb-16 max-w-2xl text-balance text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl">
          Real-world automation systems, deployed and delivering results.
        </h3>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article
                key={project.title}
                className="group flex flex-col border border-zinc-900 bg-zinc-950/50 p-8 transition-all hover:border-zinc-700 hover:bg-zinc-950"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-zinc-800 transition-colors group-hover:border-zinc-600">
                    <Icon className="h-5 w-5 text-zinc-300" />
                  </div>
                  <span className="font-mono text-xs tracking-wider text-zinc-600">
                    {project.tag}
                  </span>
                </div>

                <h4 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-px border border-zinc-900 bg-zinc-900">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="bg-black p-4">
                      <div className="text-lg font-semibold text-zinc-100">
                        {metric.value}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-zinc-600">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-zinc-800 px-3 py-1 font-mono text-xs text-zinc-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-2 border-t border-zinc-900 pt-6 text-sm text-zinc-600 transition-colors group-hover:text-zinc-300">
                  View details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
