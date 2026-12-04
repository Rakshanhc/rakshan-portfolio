import { motion, useReducedMotion } from 'motion/react';
import type { EducationItem } from '../data/portfolioData';

interface EducationSectionProps {
  education: EducationItem[];
}

export function EducationSection({ education }: EducationSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#EAE6DC]/12 pb-8">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
              02 · Academic Background
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
              Education Timeline
            </h2>
          </div>
          <p className="text-sm text-[#77766F] max-w-md">
            Structured progression from residential secondary foundations through technical diploma and undergraduate AI &amp; ML engineering.
          </p>
        </div>

        {/* Timeline Rows */}
        <div className="mt-12 relative">
          {/* Desktop timeline guide rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-[#EAE6DC]/15"
          />

          <div className="space-y-8 md:space-y-0 md:divide-y md:divide-[#EAE6DC]/10">
            {education.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-2 md:py-8 items-start"
              >
                {/* Index & Stage Label */}
                <div className="md:col-span-3 flex items-center gap-4">
                  <span className="font-mono-tabular text-sm font-medium text-[#B5A58A] w-16 shrink-0">
                    {item.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden md:inline-flex h-2.5 w-2.5 shrink-0 border border-[#B5A58A] bg-[#151515]"
                  />
                  <span className="font-mono-tabular text-xs text-[#77766F] md:pl-4">
                    {item.periodLabel}
                  </span>
                </div>

                {/* Institution & Credential */}
                <div className="md:col-span-5">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#EAE6DC]">
                    {item.institution}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#B5A58A]">
                    {item.credential}
                  </p>
                </div>

                {/* Description */}
                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-[#EAE6DC]/75">
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
