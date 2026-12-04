import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  hero: PortfolioData['hero'];
  resumePath: string;
}

export function HeroSection({ hero, resumePath }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const artworkY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative border-b border-[#EAE6DC]/12 bg-[#151515]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE6DC]/12 pb-5">
          <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
            {hero.label}
          </p>
          <p className="font-mono-tabular text-xs text-[#77766F]">
            {hero.name} · {hero.role}
          </p>
        </div>

        {/* Main Asymmetric Editorial Split */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-display text-[clamp(2.4rem,5.4vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#EAE6DC] [text-wrap:balance]">
                {hero.headline}
              </h1>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start border-t border-[#EAE6DC]/12 pt-7">
                <div className="sm:col-span-5">
                  <p className="font-display text-lg font-semibold tracking-wide text-[#EAE6DC]">
                    {hero.name}
                  </p>
                  <p className="mt-1 text-sm text-[#B5A58A]">{hero.role}</p>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-[15px] leading-relaxed text-[#EAE6DC]/80 max-w-prose">
                    {hero.introduction}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Pair */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 bg-[#EAE6DC] px-6 py-3.5 text-sm font-semibold text-[#151515] transition-colors duration-150 hover:bg-[#B5A58A] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5A58A]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={resumePath}
                download="Rakshan_HC_Resume.pdf"
                className="inline-flex items-center gap-2.5 border border-[#EAE6DC]/25 bg-[#222222] px-6 py-3.5 text-sm font-medium text-[#EAE6DC] transition-colors duration-150 hover:border-[#B5A58A] hover:text-[#B5A58A] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5A58A]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Architectural Geometric Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative overflow-hidden border border-[#EAE6DC]/12 bg-[#222222] aspect-[4/4] lg:aspect-auto lg:h-full min-h-[320px] lg:min-h-[460px]">
              <motion.div
                style={{ y: artworkY }}
                className="h-full w-full will-change-transform"
              >
                {!imgError ? (
                  <img
                    src={hero.visualImage}
                    alt={hero.visualAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#222222] p-8">
                    <svg
                      viewBox="0 0 240 240"
                      className="h-48 w-48 text-[#B5A58A]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect x="24" y="24" width="192" height="192" stroke="currentColor" strokeOpacity="0.4" />
                      <circle cx="120" cy="120" r="64" stroke="#EAE6DC" strokeOpacity="0.7" />
                      <line x1="24" y1="120" x2="216" y2="120" stroke="currentColor" strokeOpacity="0.35" />
                      <line x1="120" y1="24" x2="120" y2="216" stroke="currentColor" strokeOpacity="0.35" />
                    </svg>
                  </div>
                )}
              </motion.div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mt-10 lg:mt-14 flex items-center justify-between border-t border-[#EAE6DC]/10 pt-5">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#77766F] transition-colors hover:text-[#EAE6DC]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#B5A58A]" aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>
          <span className="font-mono-tabular text-xs text-[#77766F]">
            REVA University · CSE (AI &amp; ML)
          </span>
        </div>
      </div>
    </section>
  );
}
