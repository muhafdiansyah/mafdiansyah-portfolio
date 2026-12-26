import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { EducationSection } from "@/components/home/EducationSection";
import { ProjectsShowcaseSection } from "@/components/home/ProjectsShowcaseSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsShowcaseSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
