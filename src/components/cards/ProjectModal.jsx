import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi';
import MagneticButton from '../common/MagneticButton';
import { resolveMediaUrl } from '../../utils/driveImage';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="bento-card relative w-full max-w-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] transition-colors hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>

            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-full bg-[#5b78f6]/15 px-3 py-1 text-xs font-medium text-[#5b78f6]">
                {project.category}
              </span>
              <span className="text-xs text-[#676767]">{project.year}</span>
            </div>

            <h2 id="project-modal-title" className="text-2xl font-semibold text-white sm:text-3xl">
              {project.title}
            </h2>
            {resolveMediaUrl(project.imageUrl) && (
              <img
                src={resolveMediaUrl(project.imageUrl)}
                alt={project.title}
                className="mt-4 max-h-60 w-full rounded-2xl border border-white/10 object-cover"
              />
            )}
            <p className="mt-2 text-sm font-medium text-[#5b78f6]">{project.metrics}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#9f9f9f] sm:text-base">
              {project.description}
            </p>

            <div className="mt-6">
              <h3 className="mb-2.5 text-xs font-medium uppercase tracking-widest text-[#676767]">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton href={project.liveUrl}>
                <FiExternalLink className="h-4 w-4" />
                Live Preview
              </MagneticButton>
              <MagneticButton
                href={project.repoUrl}
                className="border border-white/15 bg-transparent hover:bg-white/10 hover:text-white"
              >
                <FiGithub className="h-4 w-4" />
                Source Code
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
