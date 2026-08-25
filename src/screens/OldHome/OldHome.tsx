import { AboutSection } from "./sections/AboutSection/AboutSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection/ProjectsSection";
import { QuoteSection } from "./sections/QuoteSection/QuoteSection";
import { SkillsSection } from "./sections/SkillsSection/SkillsSection";

const dotRows = Array.from({ length: 5 }, (_, rowIndex) => ({
  id: `row-${rowIndex}`,
  dots: Array.from(
    { length: 5 },
    (_, dotIndex) => `dot-${rowIndex}-${dotIndex}`,
  ),
}));

const socialLinks = [
  { alt: "Github", src: "/github.svg" },
  { alt: "Dribble", src: "/dribble.svg" },
  { alt: "Figma", src: "/figma.svg" },
];

const DotPattern = ({
  className,
  size,
}: {
  className: string;
  size: "w-[84px] h-[84px]" | "w-[103px] h-[103px]";
}): JSX.Element => {
  return (
    <div
      aria-hidden="true"
      className={`flex ${size} flex-col justify-between ${className}`}
    >
      {dotRows.map((row) => (
        <div key={row.id} className="flex w-full items-start justify-between">
          {row.dots.map((dot) => (
            <span key={dot} className="h-1 w-1 rounded-sm bg-gray" />
          ))}
        </div>
      ))}
    </div>
  );
};

export const OldHome = (): JSX.Element => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-app-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-77px] top-[672px] z-0 hidden w-[1530px] xl:block"
      >
        <div className="ml-[1361px] h-[91px] w-[91px] border border-solid border-[#abb2bf]" />
        <DotPattern className="ml-[31px] mt-48" size="w-[84px] h-[84px]" />
        <div className="ml-[1375px] mt-[121px] h-[155px] w-[155px] border border-solid border-[#abb2bf]" />
        <div className="mt-[810px] h-[155px] w-[155px] border border-solid border-[#abb2bf]" />
        <DotPattern className="ml-[1363px] mt-3.5" size="w-[103px] h-[103px]" />
        <DotPattern
          className="ml-[26px] mt-[308px]"
          size="w-[103px] h-[103px]"
        />
      </div>
      <HeaderSection />
      <main className="relative z-10">
        <HeroSection />
        <QuoteSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <FooterSection />
      <aside className="fixed left-[17px] top-0 z-50 inline-flex flex-col items-center gap-2 bg-app-background">
        <img
          className="h-[191px] w-px"
          alt="Line stroke"
          src="/line-10--stroke-.svg"
        />
        <nav
          aria-label="Social links"
          className="inline-flex flex-col items-center gap-2"
        >
          {socialLinks.map((socialLink) => (
            <img
              key={socialLink.alt}
              className="h-8 w-8"
              alt={socialLink.alt}
              src={socialLink.src}
            />
          ))}
        </nav>
      </aside>
    </div>
  );
};
