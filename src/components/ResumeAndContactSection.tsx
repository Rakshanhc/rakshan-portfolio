import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Download, Edit3, FileText, Mail, SlidersHorizontal, X } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { buildMailtoHref, isPlaceholderEmail, sanitizeExternalUrl } from '../utils/portfolioState';

interface ResumeAndContactSectionProps {
  data: PortfolioData;
  onUpdateEmail: (email: string) => void;
  onOpenEditor: () => void;
}

export function ResumeAndContactSection({
  data,
  onUpdateEmail,
  onOpenEditor,
}: ResumeAndContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingEmail, setEditingEmail] = useState(false);
  const [emailDraft, setEmailDraft] = useState(data.contact.email);

  const mailtoHref = buildMailtoHref(data.contact.email, 'Portfolio Inquiry');
  const emailIsPlaceholder = isPlaceholderEmail(data.contact.email);
  const safeLinkedIn = sanitizeExternalUrl(data.contact.linkedinUrl);
  const safeGithub = sanitizeExternalUrl(data.contact.githubUrl);

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailDraft.trim()) {
      onUpdateEmail(emailDraft.trim());
    }
    setEditingEmail(false);
  };

  return (
    <>
      {/* 07. RESUME DOCUMENT SECTION */}
      <section
        id="resume"
        className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#EAE6DC]/15 bg-[#222222] p-6 sm:p-10 lg:p-14"
          >
            {/* Document Header Folio */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#EAE6DC]/12 pb-8">
              <div>
                <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
                  07 · {data.resume.sectionTitle}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
                  Resume Document
                </h2>
                <p className="mt-2 text-sm text-[#EAE6DC]/75 max-w-xl">
                  {data.resume.subtitle}
                </p>
              </div>

              <a
                href={data.resume.pdfPath}
                download="Rakshan_HC_Resume.pdf"
                className="inline-flex items-center justify-center gap-3 bg-[#EAE6DC] px-7 py-4 text-sm font-semibold text-[#151515] transition-colors duration-150 hover:bg-[#B5A58A] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5A58A]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{data.resume.downloadLabel}</span>
              </a>
            </div>

            {/* Document-Inspired Architectural Sheet Preview */}
            <div className="mt-8 border border-[#EAE6DC]/12 bg-[#151515] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE6DC]/10 pb-4">
                <div className="flex items-center gap-2.5 text-xs font-mono-tabular text-[#EAE6DC]">
                  <FileText className="h-4 w-4 text-[#B5A58A]" aria-hidden="true" />
                  <span>{data.resume.summaryLine}</span>
                </div>
                <span className="font-mono-tabular text-xs text-[#77766F]">
                  {data.resume.pdfPath}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#B5A58A]">
                    Academic Track
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#EAE6DC]">
                    {data.education[0]?.institution}
                  </p>
                  <p className="mt-1 text-xs text-[#EAE6DC]/70">
                    {data.education[0]?.credential}
                  </p>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#B5A58A]">
                    Industry Experience
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#EAE6DC]">
                    {data.experience.role}
                  </p>
                  <p className="mt-1 text-xs text-[#EAE6DC]/70">
                    {data.experience.company} · {data.experience.location}
                  </p>
                </div>

                <div>
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#B5A58A]">
                    Credentials &amp; Stack
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#EAE6DC]">
                    {data.certifications.length} Verified Certifications
                  </p>
                  <p className="mt-1 text-xs text-[#EAE6DC]/70">
                    Python · C · JavaScript · React · AWS · ML
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 08. CONTACT & FOOTER */}
      <section
        id="contact"
        className="bg-[#151515] pt-20 pb-10 sm:pt-28 sm:pb-12"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
            08 · Contact
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.1rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#EAE6DC] max-w-5xl [text-wrap:balance]">
            {data.contact.headline}
          </h2>

          {/* Contact Grid */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#EAE6DC]/15 pt-10">
            {/* Email Block */}
            <div className="lg:col-span-6">
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#77766F]">
                Direct Email {emailIsPlaceholder ? '· Placeholder' : ''}
              </p>

              {!editingEmail ? (
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-medium text-[#EAE6DC] underline decoration-[#B5A58A]/50 underline-offset-8 transition-colors hover:text-[#B5A58A]"
                  >
                    <Mail className="h-5 w-5 text-[#B5A58A] shrink-0" aria-hidden="true" />
                    <span className="break-all">{data.contact.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setEmailDraft(data.contact.email);
                      setEditingEmail(true);
                    }}
                    className="inline-flex items-center gap-1.5 border border-[#EAE6DC]/20 bg-[#222222] px-3 py-1.5 text-xs font-medium text-[#EAE6DC]/85 transition-colors hover:border-[#B5A58A] hover:text-[#B5A58A]"
                  >
                    <Edit3 className="h-3 w-3" aria-hidden="true" />
                    <span>Edit Email</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSaveEmail} className="mt-3 flex flex-col sm:flex-row gap-2 max-w-md">
                  <label htmlFor="contact-email-input" className="sr-only">
                    Professional Email Address
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    value={emailDraft}
                    onChange={(e) => setEmailDraft(e.target.value)}
                    placeholder="name@domain.com"
                    className="flex-1 border border-[#EAE6DC]/25 bg-[#222222] px-3.5 py-2.5 text-sm text-[#EAE6DC] focus:border-[#B5A58A] focus:outline-none"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 bg-[#B5A58A] px-4 py-2.5 text-xs font-semibold text-[#151515] hover:bg-[#EAE6DC]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Update</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingEmail(false)}
                      aria-label="Cancel email edit"
                      className="inline-flex items-center justify-center border border-[#EAE6DC]/20 p-2.5 text-[#EAE6DC]/80 hover:text-[#EAE6DC]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
              <p className="mt-3 text-xs text-[#77766F]">{data.contact.emailNote}</p>
            </div>

            {/* Social Links */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {safeLinkedIn && (
                <a
                  href={safeLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[#EAE6DC]/12 bg-[#222222] p-5 transition-colors hover:border-[#B5A58A]"
                >
                  <div>
                    <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#77766F]">
                      Professional Network
                    </p>
                    <p className="mt-1.5 font-display text-lg font-medium text-[#EAE6DC] group-hover:text-[#B5A58A]">
                      LinkedIn
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#B5A58A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              )}

              {safeGithub && (
                <a
                  href={safeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-[#EAE6DC]/12 bg-[#222222] p-5 transition-colors hover:border-[#B5A58A]"
                >
                  <div>
                    <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#77766F]">
                      Source Repositories
                    </p>
                    <p className="mt-1.5 font-display text-lg font-medium text-[#EAE6DC] group-hover:text-[#B5A58A]">
                      GitHub
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#B5A58A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Minimal Footer */}
          <footer className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#EAE6DC]/10 pt-8 text-xs text-[#77766F]">
            <p>© {new Date().getFullYear()} {data.hero.name}. All rights reserved.</p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenEditor}
                className="inline-flex items-center gap-1.5 text-[#EAE6DC]/75 transition-colors hover:text-[#B5A58A]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Portfolio Content</span>
              </button>

              <a
                href="#home"
                className="inline-flex items-center gap-1 text-[#EAE6DC]/75 transition-colors hover:text-[#EAE6DC]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
