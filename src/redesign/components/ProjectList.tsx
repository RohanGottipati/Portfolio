import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { allProjects } from '../data/projects';
import { revealEase } from './Reveal';

function DevpostIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M6 2.5h12L23.5 12 18 21.5H6L.5 12zM8.3 7.2v9.6h3.4a4.8 4.8 0 0 0 0-9.6zm2.3 2.3h1.1a2.5 2.5 0 0 1 0 5h-1.1z"
      />
    </svg>);
}

export function ProjectList() {
  return (
    <section aria-labelledby="projects-heading">
      <motion.h1
        id="projects-heading"
        className="mb-2.5 text-center text-[15.5px] font-normal text-ink md:text-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: revealEase }}>
        <span className="border-b border-dotted border-faint/70 pb-px">projects</span>
      </motion.h1>
      <ul className="space-y-4 md:space-y-1">
        {allProjects.map((project, index) => (
          <motion.li
            key={project.name}
            className="flex flex-col items-center text-center md:grid md:grid-cols-[205px_minmax(0,1fr)_auto] md:gap-x-4 md:text-left"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.14 + Math.min(index * 0.035, 0.3), ease: revealEase }}>
            <div className="flex min-w-0 items-center justify-center gap-2 whitespace-nowrap md:justify-start">
              <span className="text-ink">{project.name}</span>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  aria-label={`${project.name} on GitHub`}
                  title={`${project.name} on GitHub`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors hover:text-[#0877f9] focus-visible:text-[#0877f9]">
                  <Github aria-hidden="true" size={17} strokeWidth={1.8} />
                </a>
              )}
              {project.devpostUrl && (
                <a
                  href={project.devpostUrl}
                  aria-label={`${project.name} on Devpost`}
                  title={`${project.name} on Devpost`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink transition-colors hover:text-[#0877f9] focus-visible:text-[#0877f9]">
                  <DevpostIcon />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  aria-label={`Visit ${project.name} live site`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-[17px] leading-none text-ink transition-colors hover:text-[#0877f9] focus-visible:text-[#0877f9]">
                  ↗
                </a>
              )}
            </div>
            <span className="text-faint md:col-start-2 md:row-start-1">
              {project.note}
            </span>
            <span className="whitespace-nowrap tabular-nums text-faint md:col-start-3 md:row-start-1 md:text-right">
              {project.year}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
