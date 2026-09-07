'use client';

import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/sections/Hero';
import { SkillsSection } from '@/components/sections/Skills';
import { ProjectsSection } from '@/components/sections/Projects';
import { ExperienceSection } from '@/components/sections/Experience';
import { AchievementsSection } from '@/components/sections/Achievements';
import { EducationSection } from '@/components/sections/Education';
import { ContactSection } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <AchievementsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
