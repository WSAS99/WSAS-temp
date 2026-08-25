import { AboutSection } from "./sections/AboutSection/AboutSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection/ProjectsSection";
import { QuoteSection } from "./sections/QuoteSection/QuoteSection";
import { SkillsSection } from "./sections/SkillsSection/SkillsSection";

export const Home = (): JSX.Element => {
  return (
    <div className="relative min-h-screen w-full bg-black text-zinc-100">
      <HeaderSection />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <QuoteSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
};
