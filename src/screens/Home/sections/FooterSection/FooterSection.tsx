import { Mail, Phone, Globe } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Offerings", href: "#offerings" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
];

const contactInfo = [
  { icon: Mail, value: "william@williamsandayautomation.com", href: "mailto:william@williamsandayautomation.com" },
  { icon: Phone, value: "+679 2383 545", href: "tel:+6792383545" },
  { icon: Globe, value: "www.williamsandayautomation.com", href: "https://www.williamsandayautomation.com" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="border-t border-zinc-900 bg-black px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="flex flex-col">
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.2em] text-zinc-100">
                WILLIAM SANDAY
              </span>
              <span className="mt-1 font-mono text-[10px] tracking-[0.15em] text-zinc-500">
                // WS Automation Solutions
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-zinc-500">
              AI Automation Specialist building tailored end-to-end enterprise
              workflows that scale.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <h3 className="font-mono text-xs tracking-wider text-zinc-600">
              // Navigation
            </h3>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs tracking-wider text-zinc-600">
              // Contact
            </h3>
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.value}
                  href={info.href}
                  className="group flex items-center gap-3 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <Icon className="h-4 w-4 text-zinc-600" />
                  {info.value}
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-900 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-zinc-600">
            © {new Date().getFullYear()} WS Automation Solutions // All rights
            reserved
          </p>
          <p className="font-mono text-xs text-zinc-700">
            Built by William Sanday
          </p>
        </div>
      </div>
    </footer>
  );
};
