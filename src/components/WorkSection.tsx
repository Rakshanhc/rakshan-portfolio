import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/portfolioState';

interface WorkSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
  onSelect: () => void;
}

function ProjectCard({ project, featuredLayout = false, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const safeGithub = sanitizeExternalUrl(project.githubUrl);
  const safeDemo = sanitizeExternalUrl(project.liveDemoUrl);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col justify-between border border-[#EAE6DC]/12 bg-[#222222] transition-colors duration-200 hover:border-[#B5A58A]/60"
    >
      <div>
        {/* Clickable Image Trigger Button */}
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Inspect ${project.title} details`}
          className={`relative block w-full overflow-hidden border-b border-[#EAE6DC]/12 bg-[#151515] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B5A58A] ${
            featuredLayout ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          {!imgError ? (
            <img
              src={project.coverImage}
              alt={`${project.title} editorial cover artwork`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#1b1b19] p-6">
              <span className="font-mono-tabular text-sm tracking-widest text-[#B5A58A]">
                {project.index} · {project.title}
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/70 via-transparent to-transparent"
          />
          <span className="font-mono-tabular absolute top-4 left-4 border border-[#EAE6DC]/20 bg-[#151515]/85 px-2.5 py-1 text-[11px] text-[#EAE6DC]">
            {project.index}
          </span>
        </button>

        {/* Card Content */}
        <div className="p-6 sm:p-7">
          <p className="text-xs font-medium tracking-wide text-[#B5A58A]">
            {project.role}
          </p>
          <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#EAE6DC]">
            <button
              type="button"
              onClick={onSelect}
              className="text-left transition-colors hover:text-[#B5A58A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5A58A]"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#EAE6DC]/80">
            {project.description}
          </p>

          {/* Unboxed Inline Technology Metadata (Zero-Pill Discipline) */}
          <p className="mt-5 font-mono-tabular text-xs leading-relaxed text-[#77766F]">
            {project.technologies.join(' · ')}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE6DC]/10 px-6 py-4 sm:px-7">
        <div className="flex flex-wrap items-center gap-4">
          {safeGithub ? (
            <a
              href={safeGithub}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAE6DC] transition-colors hover:text-[#B5A58A] whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onSelect}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77766F] transition-colors hover:text-[#EAE6DC] whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub (Placeholder)</span>
            </button>
          )}

          {safeDemo ? (
            <a
              href={safeDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAE6DC] transition-colors hover:text-[#B5A58A] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onSelect}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#77766F] transition-colors hover:text-[#EAE6DC] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo (Placeholder)</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onSelect}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#B5A58A] transition-colors hover:text-[#EAE6DC] whitespace-nowrap shrink-0"
        >
          <span>Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

export function WorkSection({ projects, onSelectProject }: WorkSectionProps) {
  const firstRow = projects.slice(0, 2);
  const secondRow = projects.slice(2);

  return (
    <section
      id="work"
      className="border-b border-[#EAE6DC]/12 bg-[#151515] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#EAE6DC]/12 pb-8">
          <div>
            <p className="font-mono-tabular text-xs tracking-[0.14em] text-[#B5A58A]">
              04 · Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#EAE6DC]">
              Engineering Projects
            </h2>
          </div>
          <p className="text-sm text-[#77766F] max-w-md">
            Five builds across cloud architecture, natural language processing, voice pipelines, web assessment, and applied machine learning. Select any project to inspect or configure repository links.
          </p>
        </div>

        {/* Asymmetric Editorial Grid Row 1: 7 + 5 columns */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {firstRow.map((project, index) => (
            <div
              key={project.id}
              className={index === 0 ? 'lg:col-span-7 flex flex-col' : 'lg:col-span-5 flex flex-col'}
            >
              <ProjectCard
                project={project}
                featuredLayout={index === 0}
                onSelect={() => onSelectProject(project)}
              />
            </div>
          ))}
        </div>

        {/* Asymmetric Editorial Grid Row 2: 3 balanced columns */}
        {secondRow.length > 0 && (
          <div className="mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {secondRow.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
