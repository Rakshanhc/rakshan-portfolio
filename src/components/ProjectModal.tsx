import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioState';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onUpdateLinks: (projectId: string, githubUrl: string, liveDemoUrl: string) => void;
}

export function ProjectModal({ project, onClose, onUpdateLinks }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [githubInput, setGithubInput] = useState('');
  const [demoInput, setDemoInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (project) {
      setGithubInput(project.githubUrl);
      setDemoInput(project.liveDemoUrl);
      setSavedNotice(false);
    }
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const safeGithub = project ? sanitizeExternalUrl(project.githubUrl) : '';
  const safeDemo = project ? sanitizeExternalUrl(project.liveDemoUrl) : '';

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    onUpdateLinks(project.id, githubInput.trim(), demoInput.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#151515]/85 backdrop-blur-sm"
          />

          {/* Modal Frame */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#EAE6DC]/20 bg-[#222222]"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#EAE6DC]/12 bg-[#222222] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular text-xs text-[#B5A58A]">
                  Project {project.index}
                </span>
                <span aria-hidden="true" className="text-[#77766F]">
                  ·
                </span>
                <span className="text-xs text-[#EAE6DC]/75">{project.role}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#EAE6DC]/20 text-[#EAE6DC] transition-colors hover:border-[#B5A58A] hover:text-[#B5A58A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Cover & Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#EAE6DC]/12 bg-[#151515]">
                <img
                  src={project.coverImage}
                  alt={`${project.title} visual showcase`}
                  referrerPolicy="no-referrer"
                  className="h-64 sm:h-80 lg:h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#EAE6DC]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#EAE6DC]/85">
                    {project.description}
                  </p>

                  <div className="mt-6 border-t border-[#EAE6DC]/12 pt-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#77766F]">
                      Technology Stack
                    </p>
                    <p className="mt-2 font-mono-tabular text-xs leading-relaxed text-[#B5A58A]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Active Links */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {safeGithub ? (
                      <a
                        href={safeGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#EAE6DC] px-4 py-2 text-xs font-semibold text-[#151515] transition-colors hover:bg-[#B5A58A]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-[#EAE6DC]/15 px-4 py-2 text-xs text-[#77766F]">
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub URL Placeholder</span>
                      </span>
                    )}

                    {safeDemo ? (
                      <a
                        href={safeDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#B5A58A]/60 px-4 py-2 text-xs font-medium text-[#EAE6DC] transition-colors hover:bg-[#B5A58A] hover:text-[#151515]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 border border-[#EAE6DC]/15 px-4 py-2 text-xs text-[#77766F]">
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo Placeholder</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Editable Link Placeholders Form */}
                <form
                  onSubmit={handleSaveLinks}
                  className="border-t border-[#EAE6DC]/12 pt-5 space-y-3"
                >
                  <p className="text-xs font-medium text-[#EAE6DC]/80">
                    Configure Project Links (saved locally)
                  </p>
                  <div>
                    <label
                      htmlFor="modal-github-url"
                      className="block text-[11px] font-mono-tabular text-[#77766F]"
                    >
                      GitHub Repository URL
                    </label>
                    <input
                      id="modal-github-url"
                      type="text"
                      value={githubInput}
                      onChange={(e) => setGithubInput(e.target.value)}
                      placeholder="https://github.com/Rakshanhc/..."
                      className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#151515] px-3 py-2 text-xs text-[#EAE6DC] placeholder:text-[#77766F]/60 focus:border-[#B5A58A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-demo-url"
                      className="block text-[11px] font-mono-tabular text-[#77766F]"
                    >
                      Live Demo URL
                    </label>
                    <input
                      id="modal-demo-url"
                      type="text"
                      value={demoInput}
                      onChange={(e) => setDemoInput(e.target.value)}
                      placeholder="https://your-demo-url.example"
                      className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#151515] px-3 py-2 text-xs text-[#EAE6DC] placeholder:text-[#77766F]/60 focus:border-[#B5A58A] focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 bg-[#B5A58A] px-4 py-2 text-xs font-semibold text-[#151515] transition-colors hover:bg-[#EAE6DC]"
                    >
                      {savedNotice ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <span>Save Links</span>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
