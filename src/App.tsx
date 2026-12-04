import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DEFAULT_PORTFOLIO_DATA, type PortfolioData, type ProjectItem } from './data/portfolioData';
import {
  clearPersistedPortfolio,
  loadPersistedPortfolio,
  savePersistedPortfolio,
} from './utils/portfolioState';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import { ProjectModal } from './components/ProjectModal';
import { ExperienceAndCertifications } from './components/ExperienceAndCertifications';
import { ResumeAndContactSection } from './components/ResumeAndContactSection';
import { ContentEditorDrawer } from './components/ContentEditorDrawer';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => loadPersistedPortfolio());
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    savePersistedPortfolio(portfolio);
  }, [portfolio]);

  const activeProject: ProjectItem | null =
    portfolio.projects.find((p) => p.id === selectedProjectId) ?? null;

  const handleUpdateProjectLinks = (
    projectId: string,
    githubUrl: string,
    liveDemoUrl: string,
  ) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, githubUrl, liveDemoUrl } : p,
      ),
    }));
  };

  const handleUpdateCertificateUrl = (certificateUrl: string) => {
    setPortfolio((prev) => ({
      ...prev,
      experience: { ...prev.experience, certificateUrl },
    }));
  };

  const handleUpdateEmail = (email: string) => {
    setPortfolio((prev) => ({
      ...prev,
      contact: { ...prev.contact, email },
    }));
  };

  const handleResetDefaults = () => {
    clearPersistedPortfolio();
    setPortfolio(DEFAULT_PORTFOLIO_DATA);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#151515] text-[#EAE6DC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#EAE6DC] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#151515]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar
          wordmark={portfolio.brandWordmark}
          resumePath={portfolio.resume.pdfPath}
        />

        <main id="main-content">
          <HeroSection
            hero={portfolio.hero}
            resumePath={portfolio.resume.pdfPath}
          />
          <AboutSection about={portfolio.about} />
          <EducationSection education={portfolio.education} />
          <SkillsSection skills={portfolio.skills} />
          <WorkSection
            projects={portfolio.projects}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
          <ExperienceAndCertifications
            experience={portfolio.experience}
            certifications={portfolio.certifications}
            onUpdateCertificateUrl={handleUpdateCertificateUrl}
          />
          <ResumeAndContactSection
            data={portfolio}
            onUpdateEmail={handleUpdateEmail}
            onOpenEditor={() => setEditorOpen(true)}
          />
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setSelectedProjectId(null)}
          onUpdateLinks={handleUpdateProjectLinks}
        />

        <ContentEditorDrawer
          open={editorOpen}
          data={portfolio}
          onClose={() => setEditorOpen(false)}
          onSave={(updated) => setPortfolio(updated)}
          onReset={handleResetDefaults}
        />
      </div>
    </MotionConfig>
  );
}
