import { ArrowRight, Calendar } from "lucide-react";

const highlights = [
  {
    title: "Website-First",
    detail: "Built around one clear action for your customers",
  },
  {
    title: "Optional Automation",
    detail: "Add follow-up, CRM, and workflows as you grow",
  },
  {
    title: "Direct 1:1 Work",
    detail: "Work directly with the builder from start to finish",
  },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-1rem)] items-center justify-center overflow-hidden bg-black px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24"
    >
      <div className="bg-grid hero-grid-drift absolute -inset-16 opacity-45" aria-hidden="true" />
      <div className="hero-ambient-glow absolute -inset-1/4" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p
          className="hero-enter mb-6 inline-flex items-center gap-2.5 border border-zinc-800 bg-zinc-950/80 px-4 py-2 font-mono text-xs tracking-wider text-zinc-300"
          style={{ animationDelay: "0ms" }}
        >
          <span className="relative inline-flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
            <span className="hero-status-dot-ring absolute inset-0 rounded-full bg-zinc-200" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-zinc-200" />
          </span>
          William Sanday Automation Solutions
        </p>

        <h1
          className="hero-enter text-balance text-3xl font-bold leading-[1.12] tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "50ms" }}
        >
          Websites and automation systems that help your business win more enquiries.
        </h1>

        <p
          className="hero-enter mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg"
          style={{ animationDelay: "100ms" }}
        >
          I build, restructure and improve websites so they turn more visitors into calls,
          bookings and customers. Once your website is working harder, I can help automate
          what happens behind the scenes.
        </p>

        <div
          className="hero-enter mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
          style={{ animationDelay: "150ms" }}
        >
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-zinc-100 px-7 py-3.5 text-base font-semibold text-black transition-colors hover:bg-white"
          >
            <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
            Book a free discovery call
          </a>
          <a
            href="#contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-zinc-700 bg-zinc-950/60 px-7 py-3.5 text-base font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <span>Tell me what you need help with</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div
          className="hero-enter mt-14 grid gap-6 border-t border-zinc-900 pt-8 text-left sm:grid-cols-3 sm:text-center lg:mt-16"
          style={{ animationDelay: "200ms" }}
        >
          {highlights.map((item) => (
            <div key={item.title} className="border-l border-zinc-800 pl-4 sm:border-l-0 sm:pl-0">
              <div className="text-base font-semibold text-zinc-100 sm:text-lg">
                {item.title}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
