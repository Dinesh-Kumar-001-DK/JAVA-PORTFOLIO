import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiImage, FiShield } from 'react-icons/fi';
import { resolveCertificateImageUrl } from '../../utils/driveImage';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CertificateCard({ cert, customLink, onPreview }) {
  const prefersReduced = usePrefersReducedMotion();
  const effectiveSource = customLink || cert.imageUrl || cert.driveLink;
  const resolvedImage = resolveCertificateImageUrl(effectiveSource);

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="bento-card group flex h-full flex-col justify-between p-6 sm:p-7"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#5b78f6]/15 text-[#5b78f6] transition-transform duration-300 group-hover:scale-110">
            <FiAward className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#9f9f9f]">
            {cert.year}
          </span>
        </div>

        {/* Certificate Image / Drive Preview Box */}
        <button
          type="button"
          onClick={() => onPreview(cert)}
          aria-label={`Preview or attach image for ${cert.title}`}
          className="relative mb-5 block h-40 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#14151a] text-left transition-colors hover:border-[#5b78f6]/50"
        >
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt={`${cert.title} certificate`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191d2b] via-[#131419] to-[#0f0f0f] px-4 text-center">
              <FiImage className="h-7 w-7 text-[#5b78f6]/80" aria-hidden="true" />
              <span className="text-xs font-medium text-white/80">
                Click to Attach Drive / Image Link
              </span>
              <span className="text-[11px] text-[#676767]">
                Supports Google Drive share URL or image file
              </span>
            </div>
          )}
        </button>

        <p className="text-[11px] font-medium uppercase tracking-widest text-[#5b78f6]">
          {cert.category}
        </p>
        <h2 className="mt-1.5 text-lg font-medium leading-snug text-white">
          {cert.title}
        </h2>
        <p className="mt-1 text-xs font-medium text-[#9f9f9f]">{cert.issuer}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#9f9f9f]">
          {cert.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/6 pt-4 text-xs">
        <div className="flex items-center gap-2 text-[#676767]">
          <FiShield className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>{cert.credentialId}</span>
        </div>

        <div className="flex items-center gap-3">
          {effectiveSource && (
            <a
              href={effectiveSource}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open external link for ${cert.title}`}
              className="inline-flex items-center gap-1 font-medium text-[#5b78f6] hover:underline"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              Drive
            </a>
          )}
          <button
            type="button"
            onClick={() => onPreview(cert)}
            className="font-medium text-white/80 transition-colors hover:text-white"
          >
            {resolvedImage ? 'View Image' : 'Add Link'}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
