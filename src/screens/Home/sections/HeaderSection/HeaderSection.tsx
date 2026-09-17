import { useEffect, useState } from "react";
import { Calendar, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Offerings", href: "#offerings" },
  { label: "What This Solves", href: "#what-this-solves" },
  { label: "Contact", href: "#contact" },
];

export const HeaderSection = (): JSX.Element => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-zinc-900"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex flex-col leading-none"
        >
          <span className="text-sm font-semibold tracking-[0.2em] text-zinc-100">
            WILLIAM SANDAY
          </span>
          <span className="mt-1 font-mono text-[10px] tracking-[0.15em] text-zinc-500">
            // WS Automation Solutions
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="group font-mono text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <span className="text-zinc-600">// </span>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="hidden items-center gap-2 bg-zinc-100 px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-white hover:shadow-[0_0_24px_rgba(255,255,255,0.2)] sm:inline-flex"
          >
            <Calendar className="h-4 w-4" />
            Book Call Now
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-zinc-300 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-zinc-900 bg-black px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="block w-full py-3 text-left font-mono text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              <span className="text-zinc-600">// </span>
              {link.label}
            </button>
          ))}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="mt-4 flex items-center justify-center gap-2 bg-zinc-100 px-5 py-3 text-sm font-medium text-black"
          >
            <Calendar className="h-4 w-4" />
            Book Call Now
          </a>
        </nav>
      )}
    </header>
  );
};
