import { useEffect } from 'react';
import './styles/portfolio.css';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { NotFoundView } from './components/pages/NotFoundView';
import { SeoHead } from './components/seo/SeoHead';
import { PrecisionCursor } from './components/ui/PrecisionCursor';
import { useRouter } from './hooks/useRouter';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  const { route, navigate } = useRouter();

  // Synchronize initial deep links (`/about`, `/projects`, `/skills`, etc.) to their section cleanly
  useEffect(() => {
    if (route.kind === 'section' && route.sectionId && route.sectionId !== 'hero') {
      const targetId = route.sectionId;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    if (route.kind === 'project') {
      const timer = window.setTimeout(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 60);
      return () => window.clearTimeout(timer);
    }

    return undefined;
    // Scroll alignment runs only on initial direct-URL mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isNotFound = route.kind === 'not-found';
  const activePath = route.path;

  return (
    <ThemeProvider>
      <SeoHead route={route} />
      <Navbar route={route} onNavigate={navigate} />

      <main>
        {isNotFound ? (
          <NotFoundView route={route} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection
              isPrimaryHeading={route.kind === 'home'}
              onNavigate={navigate}
            />
            <AboutSection
              isPrimaryHeading={activePath === '/about'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <ProjectsSection
              activeProjectSlug={route.project?.slug ?? null}
              isPrimaryHeading={activePath === '/projects'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <SkillsSection
              isPrimaryHeading={activePath === '/skills'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <ExperienceSection
              isPrimaryHeading={activePath === '/experience'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <AchievementsSection
              isPrimaryHeading={activePath === '/achievements'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <CertificationsSection
              isPrimaryHeading={activePath === '/certifications'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
            <ContactSection
              isPrimaryHeading={activePath === '/contact'}
              breadcrumbs={route.breadcrumbs}
              onNavigate={navigate}
            />
          </>
        )}
      </main>

      <Footer route={route} onNavigate={navigate} />
      <PrecisionCursor />
    </ThemeProvider>
  );
}
