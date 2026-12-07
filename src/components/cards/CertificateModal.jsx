import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiExternalLink, FiImage, FiLink, FiTrash2, FiX } from 'react-icons/fi';
import { resolveCertificateImageUrl } from '../../utils/driveImage';
import MagneticButton from '../common/MagneticButton';

export default function CertificateModal({
  cert,
  customLink,
  onSaveLink,
  onClose,
}) {
  const [linkInput, setLinkInput] = useState('');

  useEffect(() => {
    if (cert) {
      setLinkInput(customLink || cert.driveLink || cert.imageUrl || '');
    }
  }, [cert, customLink]);

  useEffect(() => {
    if (!cert) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose]);

  const activeUrl = linkInput.trim();
  const resolvedImage = resolveCertificateImageUrl(activeUrl);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!cert) return;
    onSaveLink(cert.id, activeUrl);
  };

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          key="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="bento-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] transition-colors hover:text-white"
            >
              <FiX className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-[#5b78f6]/15 px-3 py-1 text-xs font-medium text-[#5b78f6]">
              {cert.category} • {cert.year}
            </span>

            <h2 id="cert-modal-title" className="mt-3 pr-10 text-xl font-semibold text-white sm:text-2xl">
              {cert.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#9f9f9f]">{cert.issuer}</p>

            {/* Preview image */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#121318]">
              {resolvedImage ? (
                <img
                  src={resolvedImage}
                  alt={`${cert.title} preview`}
                  className="max-h-72 w-full object-contain bg-black/40"
                />
              ) : (
                <div className="flex h-48 flex-col items-center justify-center gap-2 px-4 text-center">
                  <FiImage className="h-8 w-8 text-[#5b78f6]" />
                  <p className="text-sm text-[#9f9f9f]">
                    Paste a Google Drive share link or image URL below to preview your certificate.
                  </p>
                </div>
              )}
            </div>

            {/* Drive / Image URL form */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <label
                htmlFor="cert-drive-url"
                className="flex items-center gap-2 text-xs font-medium text-[#9f9f9f]"
              >
                <FiLink className="h-3.5 w-3.5 text-[#5b78f6]" />
                Google Drive Link or Image URL
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="cert-drive-url"
                  type="url"
                  value={linkInput}
                  onChange={(event) => setLinkInput(event.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="flex-1 rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none"
                />
                <MagneticButton type="submit" className="px-5 py-2.5">
                  Save Link
                </MagneticButton>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
              {activeUrl ? (
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5b78f6] hover:underline"
                >
                  <FiExternalLink className="h-3.5 w-3.5" />
                  Open Original Link
                </a>
              ) : (
                <span className="text-xs text-[#676767]">
                  Tip: Set Google Drive link sharing to &ldquo;Anyone with the link&rdquo; for preview.
                </span>
              )}

              {customLink && (
                <button
                  type="button"
                  onClick={() => {
                    setLinkInput('');
                    onSaveLink(cert.id, '');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                  Clear Saved Link
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
