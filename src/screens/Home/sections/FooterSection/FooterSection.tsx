import { Globe, Mail, Phone } from "lucide-react";
import { Reveal } from "../../../../components/motion/Reveal";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "william@williamsandayautomation.com",
    href: "mailto:william@williamsandayautomation.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+679 7325 818",
    href: "tel:+6797325818",
  },
  {
    icon: Globe,
    label: "Website",
    value: "www.williamsandayautomation.com",
    href: "https://www.williamsandayautomation.com",
  },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="border-t border-zinc-900 bg-black px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <Reveal variant="fade" className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3 lg:gap-12">
          <div className="flex flex-col">
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.18em] text-zinc-100">
                WILLIAM SANDAY
              </span>
              <span className="mt-1.5 font-mono text-xs tracking-[0.12em] text-zinc-400">
                William Sanday Automation Solutions
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-zinc-400">
              Websites and practical automation systems that help businesses get more
              leads, enquiries, bookings and calls.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-2">
            <h2 className="mb-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
              Navigation
            </h2>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex min-h-[36px] items-center text-sm text-zinc-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-2">
            <h2 className="mb-1 font-mono text-xs uppercase tracking-wider text-zinc-400">
              Contact
            </h2>
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.value}
                  href={info.href}
                  className="group inline-flex min-h-[40px] items-center gap-3 break-all text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  <Icon className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  <span>{info.value}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-zinc-900 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-zinc-400">
            © {new Date().getFullYear()} William Sanday Automation Solutions. All rights reserved.
          </p>
          <p className="font-mono text-xs text-zinc-500">
            Scale without hiring
          </p>
        </div>
      </Reveal>
    </footer>
  );
};
