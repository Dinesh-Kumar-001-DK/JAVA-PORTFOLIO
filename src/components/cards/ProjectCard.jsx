import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import CornerArrow from '../common/CornerArrow';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { resolveMediaUrl } from '../../utils/driveImage';

export default function ProjectCard({ project, onSelect }) {
  const prefersReduced = usePrefersReducedMotion();
  const projectImg = resolveMediaUrl(project.imageUrl);

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -5 }}
      className="bento-card group flex h-full flex-col justify-between p-5 sm:p-6"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Inspect ${project.title} details`}
          className="relative mb-5 block w-full overflow-hidden rounded-[22px] border border-white/10 text-left transition-transform duration-300 group-hover:scale-[1.01]"
          style={{
            background: `linear-gradient(135deg, ${project.accentFrom || '#5b78f6'}33 0%, ${project.accentTo || '#38bdf8'}18 100%)`,
          }}
        >
          {projectImg ? (
            <div className="relative h-44 w-full">
              <img
                src={projectImg}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-3.5">
                <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/90">
                  {project.category}
                </span>
                <span className="text-xs font-medium text-white/80">{project.year}</span>
              </div>
            </div>
          ) : (
            <div className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/85">
                  {project.category}
                </span>
                <span className="text-xs font-medium text-white/60">{project.year}</span>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0f0f0f]/80 p-3.5 backdrop-blur-sm">
                <div className="mb-2.5 flex items-center justify-between">
                  <div
                    className="h-2.5 w-20 rounded-full"
                    style={{ backgroundColor: project.accentFrom || '#5b78f6' }}
                  />
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded bg-white/15" />
                  <div className="h-2 w-1/2 rounded bg-white/10" />
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#9f9f9f]">
                  <span>{project.metrics}</span>
                </div>
              </div>
            </div>
          )}
        </button>

        <div className="flex flex-wrap gap-1.5">
          {(project.stack || []).slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/8 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#9f9f9f]"
            >
              {tech}
            </span>
          ))}
        </div>

        <h3 className="mt-3 text-xl font-medium tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#9f9f9f]">
          {project.tagline}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/6 pt-4">
        <div className="flex items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit live demo for ${project.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9f9f9f] transition-colors hover:text-white"
          >
            <FiExternalLink className="h-3.5 w-3.5" />
            Live
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source repository for ${project.title}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9f9f9f] transition-colors hover:text-white"
          >
            <FiGithub className="h-3.5 w-3.5" />
            Code
          </a>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open ${project.title} case study`}
          className="cursor-pointer"
        >
          <CornerArrow />
        </button>
      </div>
    </motion.article>
  );
}
