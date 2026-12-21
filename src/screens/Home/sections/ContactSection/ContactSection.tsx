import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone, Send } from "lucide-react";
import { isSupabaseConfigured, supabase } from "../../../../lib/supabase";

const helpOptions = [
  "New website",
  "Improve my existing website",
  "More enquiries or bookings",
  "CRM or lead management",
  "Automate repetitive work",
  "Chat or booking agent",
  "Not sure yet",
];

type Status = "idle" | "loading" | "success" | "error";

export const ContactSection = (): JSX.Element => {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(form);
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const company = ((formData.get("company") as string) || "").trim();
    const service = ((formData.get("service") as string) || "").trim();
    const message = ((formData.get("message") as string) || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email address, and message.");
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!isSupabaseConfigured) {
      console.warn("Supabase credentials not configured. Form submission simulated locally:", {
        name,
        email,
        company,
        service,
        message,
      });
      setStatus("success");
      form.reset();
      return;
    }

    const { error } = await supabase.from("contact_submissions").insert({
      name,
      email,
      company: company || null,
      service: service || null,
      message,
    });

    if (error) {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending your enquiry. Please try again or email william@williamsandayautomation.com directly."
      );
      return;
    }

    setStatus("success");
    form.reset();
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="bg-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="bg-radial-fade absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Contact
          </span>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <h2 className="text-balance text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl lg:text-4xl">
              Let’s improve the way your business gets enquiries.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300">
              Tell me what your website or business process is struggling with. I’ll help
              you identify the most useful next step.
            </p>

            <div className="mt-8 space-y-px border border-zinc-900 bg-zinc-900">
              <a
                href="mailto:william@williamsandayautomation.com"
                className="group flex min-h-[64px] items-center gap-4 bg-black p-4 transition-colors hover:bg-zinc-950"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-800 group-hover:border-zinc-600">
                  <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Email
                  </div>
                  <div className="break-all text-sm text-zinc-200 group-hover:text-white">
                    william@williamsandayautomation.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+6792383545"
                className="group flex min-h-[64px] items-center gap-4 bg-black p-4 transition-colors hover:bg-zinc-950"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-800 group-hover:border-zinc-600">
                  <Phone className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    Phone
                  </div>
                  <div className="text-sm text-zinc-200 group-hover:text-white">
                    +679 2383 545
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8 lg:p-10">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-emerald-400" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-zinc-100">
                  Enquiry sent.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-300">
                  Thanks for reaching out. William will review your message and reply
                  directly. For urgent enquiries, call or email using the details beside
                  this form.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-zinc-200"
                    >
                      Name <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="min-h-[46px] border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 sm:text-sm"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-zinc-200"
                    >
                      Email <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="min-h-[46px] border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 sm:text-sm"
                      placeholder="you@yourbusiness.com"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="company"
                      className="text-sm font-medium text-zinc-200"
                    >
                      Business name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      className="min-h-[46px] border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 sm:text-sm"
                      placeholder="Your business name"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service"
                      className="text-sm font-medium text-zinc-200"
                    >
                      What do you need help with?
                    </label>
                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      className="min-h-[46px] border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-zinc-100 sm:text-sm"
                    >
                      <option value="" className="bg-zinc-950 text-zinc-400">
                        Select an option
                      </option>
                      {helpOptions.map((option) => (
                        <option key={option} value={option} className="bg-zinc-950 text-zinc-100">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-zinc-200"
                  >
                    Message <span className="text-zinc-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 sm:text-sm"
                    placeholder="Tell me a little about your business and what you would like to improve..."
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-red-800 bg-red-950/60 px-4 py-3 text-sm text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-zinc-100 px-8 py-3.5 text-base font-semibold text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
