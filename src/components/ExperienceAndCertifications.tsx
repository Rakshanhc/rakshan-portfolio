import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Award, Check, Edit3, X } from 'lucide-react';
import type { CertificationItem, ExperienceItem } from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioState';

interface ExperienceAndCertificationsProps {
  experience: ExperienceItem;
  certifications: CertificationItem[];
  onUpdateCertificateUrl: (url: string) => void;
}

export function ExperienceAndCertifications({
  experience,
  certifications,
  onUpdateCertificateUrl,
}: ExperienceAndCertificationsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [editingCert, setEditingCert] = useState(false);
  const [certDraft, setCertDraft] = useState(experience.certificateUrl);

  const safeCertificateUrl = sanitizeExternalUrl(experience.certificateUrl);

  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCertificateUrl(certDraft.trim());
    setEditingCert(false);
  };

  return (
    <section
      id="experience"
      className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Experience Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
              05 · Experience
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
              Industry Internship
            </h2>

            <div className="mt-8 border border-[#EAE6DC]/12 bg-[#222222] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAE6DC]/12 pb-5">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#EAE6DC]">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#B5A58A]">
                    {experience.company}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-[#77766F]">
                  {experience.location}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#EAE6DC]/85">
                {experience.summary}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#EAE6DC]/10 pt-5">
                {experience.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#EAE6DC]/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-3 shrink-0 bg-[#B5A58A]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Editable Certificate Link Placeholder */}
              <div className="mt-7 border-t border-[#EAE6DC]/12 pt-5">
                {!editingCert ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {safeCertificateUrl ? (
                      <a
                        href={safeCertificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#EAE6DC] transition-colors hover:text-[#B5A58A]"
                      >
                        <Award className="h-4 w-4 text-[#B5A58A]" aria-hidden="true" />
                        <span>View Internship Certificate</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-xs text-[#77766F]">
                        <Award className="h-4 w-4 text-[#B5A58A]" aria-hidden="true" />
                        <span>Certificate Link (Editable Placeholder)</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setCertDraft(experience.certificateUrl);
                        setEditingCert(true);
                      }}
                      className="inline-flex items-center gap-1.5 border border-[#EAE6DC]/20 px-3 py-1.5 text-xs font-medium text-[#EAE6DC]/85 transition-colors hover:border-[#B5A58A] hover:text-[#B5A58A]"
                    >
                      <Edit3 className="h-3 w-3" aria-hidden="true" />
                      <span>{safeCertificateUrl ? 'Edit Link' : 'Set Certificate URL'}</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveCert} className="space-y-3">
                    <label
                      htmlFor="internship-cert-url"
                      className="block text-xs font-mono-tabular text-[#B5A58A]"
                    >
                      Internship Certificate URL
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="internship-cert-url"
                        type="text"
                        value={certDraft}
                        onChange={(e) => setCertDraft(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="flex-1 border border-[#EAE6DC]/20 bg-[#151515] px-3 py-2 text-xs text-[#EAE6DC] placeholder:text-[#77766F] focus:border-[#B5A58A] focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1 bg-[#B5A58A] px-3.5 py-2 text-xs font-semibold text-[#151515] hover:bg-[#EAE6DC]"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCert(false)}
                          aria-label="Cancel certificate URL edit"
                          className="inline-flex items-center justify-center border border-[#EAE6DC]/20 p-2 text-[#EAE6DC]/80 hover:text-[#EAE6DC]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            id="certifications"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
              06 · Credentials
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
              Certifications
            </h2>

            <div className="mt-8 border-t border-[#EAE6DC]/12 divide-y divide-[#EAE6DC]/12">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 transition-colors hover:bg-[#222222]/40 px-2 -mx-2"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tabular text-xs text-[#B5A58A] shrink-0">
                      {cert.index}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-medium text-[#EAE6DC] group-hover:text-[#B5A58A] transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                  <span className="pl-8 sm:pl-0 font-mono-tabular text-xs text-[#77766F] shrink-0">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
