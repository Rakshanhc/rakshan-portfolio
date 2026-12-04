import { motion, useReducedMotion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface AboutSectionProps {
  about: PortfolioData['about'];
}

export function AboutSection({ about }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Index & Headline Lead */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
                01 · {about.sectionTitle}
              </p>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.15] tracking-tight text-[#EAE6DC] [text-wrap:balance]">
                {about.lead}
              </h2>
            </div>

            {/* Focus Areas as clean unboxed hairline grid */}
            <div className="mt-10 border-t border-[#EAE6DC]/12 pt-6">
              <p className="text-xs font-medium tracking-wider text-[#77766F] uppercase">
                Core Focus
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {about.focusAreas.map((area, index) => (
                  <div
                    key={area}
                    className="flex items-baseline gap-3 border-b border-[#EAE6DC]/10 pb-2.5 text-sm text-[#EAE6DC]"
                  >
                    <span className="font-mono-tabular text-xs text-[#B5A58A]">
                      0{index + 1}
                    </span>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Prose + Personal Philosophy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.25, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6 text-base leading-[1.75] text-[#EAE6DC]/85 max-w-prose">
              <p>{about.bioParagraphOne}</p>
              <p>{about.bioParagraphTwo}</p>
            </div>

            {/* Personal Philosophy Block (all-around hairline border, zero left stripe cliché) */}
            <div className="border border-[#EAE6DC]/12 bg-[#222222] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#EAE6DC]/12 pb-4">
                <h3 className="font-display text-base font-semibold tracking-wide text-[#EAE6DC]">
                  {about.philosophyTitle}
                </h3>
                <span className="font-mono-tabular text-xs text-[#B5A58A]">
                  Principle
                </span>
              </div>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#EAE6DC]/85">
                {about.philosophyStatement}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
