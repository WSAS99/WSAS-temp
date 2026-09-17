import { useState, type FormEvent } from "react";
import { Calendar, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../../../../lib/supabase";

const services = [
  "Legal Intake Prototype Website",
  "24/7 Speed-to-Lead Response",
  "Conversational Intake Assistant",
  "Full Intake Strategy",
];

const faqs = [
  {
    question: "Am I talking to a real person right now?",
    answer:
      "No. This is an AI assistant, clearly identified as such. It handles initial screening and scheduling. A human (William) is available any time you ask.",
  },
  {
    question: "What happens to my firm's information?",
    answer:
      "Nothing shared beyond what's needed to respond to your inquiry. No case data is used to train models or shared across other firms' systems.",
  },
  {
    question: "Does the AI give legal advice?",
    answer:
      "No. It collects intake information and schedules consultations. It does not interpret law or evaluate case outcomes.",
  },
  {
    question: "How fast can this actually go live?",
    answer:
      "The fastest path is the prototype build, followed by a focused build cycle once scope is confirmed on a call. Exact timing depends on what's being built.",
  },
];

type Status = "idle" | "loading" | "success" | "error";

export const ContactSection = (): JSX.Element => {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const name = (formData.get("name") as string) || "";
    const email = (formData.get("email") as string) || "";
    const company = (formData.get("company") as string) || "";
    const service = (formData.get("service") as string) || "";
    const message = (formData.get("message") as string) || "";

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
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
      e.currentTarget.reset();
      return;
    }

    const { error } = await supabase.from("contact_submissions").insert({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || null,
      service: service || null,
      message: message.trim(),
    });

    if (error) {
      setStatus("error");
      setErrorMessage("Something went wrong sending your message. Please try again.");
      return;
    }

    setStatus("success");
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="relative border-t border-zinc-900 bg-black px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-0 bg-radial-fade" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* FAQ Block */}
        <div className="mb-24">
          <div className="mb-12 flex items-center gap-4">
            <h2 className="font-mono text-sm tracking-wider text-zinc-500">
              // FAQ
            </h2>
            <div className="h-px flex-1 bg-zinc-900" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-zinc-900 bg-zinc-950/50 p-6 sm:p-8"
              >
                <div className="mb-3 font-mono text-xs text-zinc-600">
                  0{index + 1} //
                </div>
                <h4 className="text-base font-semibold text-zinc-100 sm:text-lg">
                  {faq.question}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Header */}
        <div className="mb-16 flex items-center gap-4">
          <h2 className="font-mono text-sm tracking-wider text-zinc-500">
            // Contact
          </h2>
          <div className="h-px flex-1 bg-zinc-900" />
        </div>

        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div className="flex flex-col justify-center">
            <h3 className="text-balance text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl lg:text-5xl">
              Talk to the Intake Assistant
            </h3>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-zinc-400">
              Chat below for a quick mini audit of your current intake process.
              If it's a fit, you'll get the option to book a call directly.
            </p>

            <div className="mt-10 space-y-px border border-zinc-900 bg-zinc-900">
              <a
                href="mailto:william@williamsandayautomation.com"
                className="group flex items-center gap-4 bg-black p-5 transition-colors hover:bg-zinc-950"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-zinc-800">
                  <Send className="h-4 w-4 text-zinc-400" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-600">Email //</div>
                  <div className="text-sm text-zinc-300">
                    william@williamsandayautomation.com
                  </div>
                </div>
              </a>
              <a
                href="tel:+6792383545"
                className="group flex items-center gap-4 bg-black p-5 transition-colors hover:bg-zinc-950"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-zinc-800">
                  <Calendar className="h-4 w-4 text-zinc-400" />
                </div>
                <div>
                  <div className="font-mono text-xs text-zinc-600">Mobile //</div>
                  <div className="text-sm text-zinc-300">+679 2383 545</div>
                </div>
              </a>
            </div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950/50 p-8 lg:p-10">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                <h4 className="mt-6 text-xl font-semibold text-zinc-100">
                  Message sent.
                </h4>
                <p className="mt-3 text-sm text-zinc-400">
                  William will get back to you within 24 hours. For immediate
                  scheduling, reach out directly via email or phone.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 border border-zinc-700 px-6 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="font-mono text-xs text-zinc-500"
                    >
                      Name //
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="border-b border-zinc-800 bg-transparent pb-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-700 focus:border-zinc-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-mono text-xs text-zinc-500"
                    >
                      Email //
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="border-b border-zinc-800 bg-transparent pb-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-700 focus:border-zinc-500"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="company"
                      className="font-mono text-xs text-zinc-500"
                    >
                      Company //
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className="border-b border-zinc-800 bg-transparent pb-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-700 focus:border-zinc-500"
                      placeholder="Company name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="service"
                      className="font-mono text-xs text-zinc-500"
                    >
                      Service //
                    </label>
                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      className="border-b border-zinc-800 bg-transparent pb-3 text-sm text-zinc-100 outline-none transition-colors focus:border-zinc-500"
                    >
                      <option value="" className="bg-zinc-950">
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-zinc-950">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="font-mono text-xs text-zinc-500"
                  >
                    Message //
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="border-b border-zinc-800 bg-transparent pb-3 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-700 focus:border-zinc-500"
                    placeholder="Tell us about your automation needs..."
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex items-center justify-center gap-2 bg-zinc-100 px-8 py-4 text-sm font-semibold text-black transition-all hover:bg-white hover:shadow-[0_0_32px_rgba(255,255,255,0.2)] disabled:opacity-50"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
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
