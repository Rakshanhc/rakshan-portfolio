import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { SkillGroup } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleSkills =
    selectedCategory === 'all'
      ? skills
      : skills.filter((group) => group.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#EAE6DC]/12 pb-8">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
              03 · Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
              Technical Stack
            </h2>
          </div>

          {/* Interactive Category Filter Bar (functional buttons, zero static pills) */}
          <div
            role="group"
            aria-label="Filter technical skill categories"
            className="flex flex-wrap items-center gap-1.5 border border-[#EAE6DC]/12 bg-[#222222] p-1"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#EAE6DC] text-[#151515]'
                  : 'text-[#EAE6DC]/70 hover:text-[#EAE6DC]'
              }`}
            >
              All
            </button>
            {skills.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedCategory(group.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === group.id
                    ? 'bg-[#EAE6DC] text-[#151515]'
                    : 'text-[#EAE6DC]/70 hover:text-[#EAE6DC]'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        {/* Minimal Architectural Skill Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between border border-[#EAE6DC]/12 bg-[#222222] p-6 transition-colors duration-200 hover:border-[#B5A58A]/50"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#EAE6DC]/10 pb-4">
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#EAE6DC]">
                  {group.category}
                </h3>
                <span className="font-mono-tabular text-xs text-[#B5A58A]">
                  {group.index}
                </span>
              </div>

              <ul className="mt-5 divide-y divide-[#EAE6DC]/8">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-2.5 text-sm text-[#EAE6DC]/90 transition-colors group-hover:text-[#EAE6DC]"
                  >
                    <span>{skill}</span>
                    <span
                      aria-hidden="true"
                      className="h-px w-4 bg-[#77766F]/50 transition-all duration-200 group-hover:w-7 group-hover:bg-[#B5A58A]"
                    />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
