import { useEffect, useState } from "react";
import { Calendar, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HeaderSection = (): JSX.Element => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-zinc-900 bg-black/95 backdrop-blur-md"
          : "border-b border-transparent bg-black/70 backdrop-blur-sm"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-zinc-100 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="flex min-w-0 flex-col leading-none"
        >
          <span className="truncate text-xs font-semibold tracking-[0.14em] text-zinc-100 sm:text-sm sm:tracking-[0.2em]">
            WILLIAM SANDAY
          </span>
          <span className="mt-1 truncate font-mono text-[10px] tracking-[0.12em] text-zinc-400">
            Automation Solutions
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-2 text-sm text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            onClick={closeMobileMenu}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap bg-zinc-100 px-3.5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-white sm:px-5 sm:text-sm"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book a Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-zinc-800 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-zinc-900 bg-black px-4 pb-6 pt-3 sm:px-6 lg:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMobileMenu}
                className="flex min-h-[48px] items-center border-b border-zinc-900/80 text-base text-zinc-200 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={closeMobileMenu}
            className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 bg-zinc-100 px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Call
          </a>
        </nav>
      )}
    </header>
  );
};
