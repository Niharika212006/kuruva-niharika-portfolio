import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import {
  portfolioData,
  type AchievementCert,
  type ProjectItem,
} from '../data/portfolio';
import { AboutSection } from '../sections/AboutSection';
import { AchievementsSection } from '../sections/AchievementsSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { Footer } from '../sections/Footer';
import { HeroSection } from '../sections/HeroSection';
import { ImpactSection } from '../sections/ImpactSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';

const CaseStudyDialog = lazy(() =>
  import('../components/CaseStudyDialog').then((m) => ({ default: m.CaseStudyDialog }))
);
const CertificateDialog = lazy(() =>
  import('../components/CertificateDialog').then((m) => ({ default: m.CertificateDialog }))
);

export function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] =
    useState<AchievementCert | null>(null);

  const handleOpenCertificateById = useCallback((certId: string) => {
    const found = portfolioData.achievements.items.find((c) => c.id === certId);
    if (found) {
      setSelectedCertificate(found);
    }
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.shortTitle} Case Study | ${portfolioData.candidate.fullName}`;
    } else if (selectedCertificate) {
      document.title = `${selectedCertificate.title} | ${portfolioData.candidate.fullName}`;
    } else {
      document.title = portfolioData.seo.title;
    }
  }, [selectedProject, selectedCertificate]);

  return (
    <div className="relative min-h-screen bg-[#080C16] bg-architectural-grid text-[#F8FAFC]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ImpactSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onOpenCertificate={handleOpenCertificateById}
        />
        <SkillsSection />
        <EducationSection />
        <AchievementsSection onPreviewCertificate={setSelectedCertificate} />
        <ContactSection />
      </main>

      <Footer />

      <Suspense fallback={null}>
        {selectedProject && (
          <CaseStudyDialog
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onOpenCertificate={handleOpenCertificateById}
          />
        )}
        {selectedCertificate && (
          <CertificateDialog
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />
        )}
      </Suspense>
    </div>
  );
}
