import { AboutSection } from "./sections/AboutSection/AboutSection";
import { ContactSection } from "./sections/ContactSection/ContactSection";
import { EntryServiceSection } from "./sections/EntryServiceSection/EntryServiceSection";
import { FaqSection } from "./sections/FaqSection/FaqSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection/HowItWorksSection";
import { PathwaySection } from "./sections/PathwaySection/PathwaySection";
import { ProblemSection } from "./sections/ProblemSection/ProblemSection";
import { ServicesSection } from "./sections/ServicesSection/ServicesSection";

export const Home = (): JSX.Element => {
  return (
    <div className="relative min-h-screen w-full bg-black text-zinc-100">
      <HeaderSection />
      <main id="main-content">
        <HeroSection />
        <ProblemSection />
        <EntryServiceSection />
        <PathwaySection />
        <ServicesSection />
        <HowItWorksSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
};
