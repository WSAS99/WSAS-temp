import { ArrowRight, Calendar } from "lucide-react";

export const HeroSection = (): JSX.Element => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 pt-24 lg:px-8">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-radial-fade"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 border border-zinc-800 px-4 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-xs tracking-wider text-zinc-400">
            // Currently taking on a limited number of projects
          </span>
        </div>

        <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl">
          Speed to Lead for Personal Injury Firms.
          <br />
          <span className="text-zinc-500">Never Lose a Case to Slow Response Time.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-balance text-lg leading-relaxed text-zinc-400">
          William Sanday builds AI intake and response systems for personal injury and legal
          firms - so the moment a potential client reaches out, they get a reply, not a voicemail.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={scrollToContact}
            className="group inline-flex w-full items-center justify-center gap-2 bg-zinc-100 px-8 py-4 text-base font-semibold text-black transition-all hover:bg-white hover:shadow-[0_0_32px_rgba(255,255,255,0.2)] sm:w-auto"
          >
            Chat With the Intake Assistant
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={scrollToContact}
            className="inline-flex w-full items-center justify-center gap-2 border border-zinc-700 px-8 py-4 text-base font-medium text-zinc-200 transition-all hover:border-zinc-500 hover:bg-zinc-900 sm:w-auto"
          >
            <Calendar className="h-5 w-5" />
            Book a Call
          </button>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-8 sm:gap-12 border-t border-zinc-900 pt-8">
          {[
            { value: "Speed to Lead", label: "Core Focus" },
            { value: "PI & Legal", label: "Niche Focus" },
            { value: "1:1", label: "Direct Access, No Account Managers" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-zinc-100 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-xs text-zinc-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
