import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/sections/about-section";
import { ContactFooter } from "@/sections/contact-footer";
import { HeroSection } from "@/sections/hero-section";
import { JourneySection } from "@/sections/journey-section";
import { ProjectsSection } from "@/sections/projects-section";
import { SkillsSection } from "@/sections/skills-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
      </main>
      <ContactFooter />
    </div>
  );
}
