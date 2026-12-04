import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Download, RotateCcw, X } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface ContentEditorDrawerProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSave: (updated: PortfolioData) => void;
  onReset: () => void;
}

export function ContentEditorDrawer({
  open,
  data,
  onClose,
  onSave,
  onReset,
}: ContentEditorDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(data);
      setSavedFlag(false);
    }
  }, [open, data]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 1800);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-content.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Content Editor"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#151515]/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#EAE6DC]/15 bg-[#151515]"
          >
            <div className="flex items-center justify-between border-b border-[#EAE6DC]/12 px-6 py-4">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#B5A58A]">
                  Content Studio
                </p>
                <h2 className="font-display text-lg font-semibold text-[#EAE6DC]">
                  Edit Portfolio Content
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close content editor"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#EAE6DC]/20 text-[#EAE6DC] hover:border-[#B5A58A] hover:text-[#B5A58A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Hero */}
              <div className="space-y-4 border-b border-[#EAE6DC]/12 pb-6">
                <h3 className="font-mono-tabular text-xs uppercase tracking-wider text-[#B5A58A]">
                  Hero
                </h3>
                <div>
                  <label htmlFor="edit-hero-headline" className="block text-xs text-[#77766F]">
                    Headline
                  </label>
                  <input
                    id="edit-hero-headline"
                    type="text"
                    value={draft.hero.headline}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, headline: e.target.value } })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-role" className="block text-xs text-[#77766F]">
                    Professional Role
                  </label>
                  <input
                    id="edit-hero-role"
                    type="text"
                    value={draft.hero.role}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, role: e.target.value } })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="edit-hero-intro" className="block text-xs text-[#77766F]">
                    Introduction
                  </label>
                  <textarea
                    id="edit-hero-intro"
                    rows={3}
                    value={draft.hero.introduction}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, introduction: e.target.value } })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
              </div>

              {/* About & Philosophy */}
              <div className="space-y-4 border-b border-[#EAE6DC]/12 pb-6">
                <h3 className="font-mono-tabular text-xs uppercase tracking-wider text-[#B5A58A]">
                  About &amp; Philosophy
                </h3>
                <div>
                  <label htmlFor="edit-about-lead" className="block text-xs text-[#77766F]">
                    Lead Statement
                  </label>
                  <textarea
                    id="edit-about-lead"
                    rows={2}
                    value={draft.about.lead}
                    onChange={(e) =>
                      setDraft({ ...draft, about: { ...draft.about, lead: e.target.value } })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="edit-philosophy" className="block text-xs text-[#77766F]">
                    Personal Philosophy
                  </label>
                  <textarea
                    id="edit-philosophy"
                    rows={3}
                    value={draft.about.philosophyStatement}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, philosophyStatement: e.target.value },
                      })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Experience & Contact */}
              <div className="space-y-4 border-b border-[#EAE6DC]/12 pb-6">
                <h3 className="font-mono-tabular text-xs uppercase tracking-wider text-[#B5A58A]">
                  Experience &amp; Contact
                </h3>
                <div>
                  <label htmlFor="edit-cert-url" className="block text-xs text-[#77766F]">
                    Internship Certificate URL
                  </label>
                  <input
                    id="edit-cert-url"
                    type="text"
                    value={draft.experience.certificateUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        experience: { ...draft.experience, certificateUrl: e.target.value },
                      })
                    }
                    placeholder="https://..."
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="edit-contact-email" className="block text-xs text-[#77766F]">
                    Contact Email
                  </label>
                  <input
                    id="edit-contact-email"
                    type="email"
                    value={draft.contact.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, email: e.target.value },
                      })
                    }
                    className="mt-1 w-full border border-[#EAE6DC]/15 bg-[#222222] px-3 py-2 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Projects Quick Link & Copy Editor */}
              <div className="space-y-4">
                <h3 className="font-mono-tabular text-xs uppercase tracking-wider text-[#B5A58A]">
                  Projects
                </h3>
                {draft.projects.map((proj, idx) => (
                  <div key={proj.id} className="border border-[#EAE6DC]/12 bg-[#222222] p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-[#EAE6DC]">
                      {proj.index} · {proj.title}
                    </p>
                    <input
                      type="text"
                      aria-label={`${proj.title} GitHub URL`}
                      value={proj.githubUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, githubUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      placeholder="GitHub URL"
                      className="w-full border border-[#EAE6DC]/15 bg-[#151515] px-3 py-1.5 text-xs text-[#EAE6DC] placeholder:text-[#77766F]"
                    />
                    <input
                      type="text"
                      aria-label={`${proj.title} Live Demo URL`}
                      value={proj.liveDemoUrl}
                      onChange={(e) => {
                        const next = [...draft.projects];
                        next[idx] = { ...proj, liveDemoUrl: e.target.value };
                        setDraft({ ...draft, projects: next });
                      }}
                      placeholder="Live Demo URL"
                      className="w-full border border-[#EAE6DC]/15 bg-[#151515] px-3 py-1.5 text-xs text-[#EAE6DC] placeholder:text-[#77766F]"
                    />
                  </div>
                ))}
              </div>

              {/* Sticky Footer Actions */}
              <div className="sticky bottom-0 -mx-6 -mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE6DC]/15 bg-[#151515] px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1.5 border border-[#EAE6DC]/20 px-3 py-2 text-xs text-[#EAE6DC]/80 hover:border-[#B5A58A] hover:text-[#EAE6DC]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Defaults</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 border border-[#EAE6DC]/20 px-3 py-2 text-xs text-[#EAE6DC]/80 hover:border-[#B5A58A] hover:text-[#EAE6DC]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Export JSON</span>
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#EAE6DC] px-5 py-2 text-xs font-semibold text-[#151515] hover:bg-[#B5A58A]"
                >
                  {savedFlag ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Changes Applied</span>
                    </>
                  ) : (
                    <span>Save Changes</span>
                  )}
                </button>
              </div>
            </form>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
