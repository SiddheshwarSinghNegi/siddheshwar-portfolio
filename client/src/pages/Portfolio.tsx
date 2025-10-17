import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import ResearchSection from '@/components/ResearchSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';

export default function Portfolio() {
  return (
    <div className="min-h-screen gradient-bg" data-testid="page-portfolio">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ResearchSection />
      <SkillsSection />
      <ContactSection />
      <footer className="py-8 border-t border-border" data-testid="footer-main">
        <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
          <p data-testid="text-footer">© 2025 Siddheshwar Singh Negi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
