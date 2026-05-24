import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ReposSection } from "@/components/sections/ReposSection";
import { WritingSection } from "@/components/sections/WritingSection";
import { PersonalSection } from "@/components/sections/PersonalSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { IntroWrapper } from "@/components/shared/IntroWrapper";

export default function HomePage() {
  return (
    <IntroWrapper>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      
      {/* Journey - horizontal scroll with fire transitions */}
      <JourneySection />
      
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <CertificationsSection />
      <ReposSection />
      <WritingSection />
      <PersonalSection />
      <ContactSection />
      <ResumeSection />
    </IntroWrapper>
  );
}
