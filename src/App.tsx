import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from './portfolioConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MathematicsLab3D } from './components/MathematicsLab3D';
import { InterestsAndAchievements } from './components/InterestsAchievementsSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  useEffect(() => {
    const ids = PORTFOLIO_CONFIG.navigation.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#080B16] text-white">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection
          onOpenMathLab={() => scrollToSection('math-lab')}
        />
        <MathematicsLab3D />
        <InterestsAndAchievements />
        <ContactAndFooter />
      </main>
    </div>
  );
}
