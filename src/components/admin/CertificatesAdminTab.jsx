import { useState } from 'react';
import { FiAward, FiEdit2, FiPlus, FiTrash2, FiUpload, FiX } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import { readFileAsDataUrl, resolveMediaUrl } from '../../utils/driveImage';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

const blankCert = () => ({
  id: `cert-${Date.now()}`,
  title: '',
  issuer: '',
  year: new Date().getFullYear().toString(),
  category: 'Achievement',
  credentialId: '',
  description: '',
  driveLink: '',
  imageUrl: '',
});

export default function CertificatesAdminTab({ onNotify }) {
  const { certificates, upsertCertificate, deleteCertificate } = usePortfolio();
  const [draft, setDraft] = useState(blankCert);
  const [isEditing, setIsEditing] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const startEdit = (cert) => {
    setDraft({ ...cert, driveLink: cert.driveLink || '', imageUrl: cert.imageUrl || '' });
    setIsEditing(true);
    setUploadError('');
  };

  const resetForm = () => {
    setDraft(blankCert());
    setIsEditing(false);
    setUploadError('');
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await readFileAsDataUrl(file, 1.8);
      setDraft((prev) => ({ ...prev, imageUrl: dataUrl }));
    } catch (err) {
      setUploadError(err.message);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.title.trim()) return;

    upsertCertificate({
      ...draft,
      title: draft.title.trim(),
      issuer: draft.issuer.trim(),
      year: draft.year.trim(),
      category: draft.category.trim() || 'Certificate',
      credentialId: draft.credentialId.trim() || 'VERIFIED',
      description: draft.description.trim(),
      driveLink: draft.driveLink.trim(),
      imageUrl: draft.imageUrl.trim(),
    });

    onNotify(isEditing ? `Updated "${draft.title}".` : `Added certificate "${draft.title}".`);
    resetForm();
  };

  const previewUrl = resolveMediaUrl(draft.imageUrl || draft.driveLink);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="bento-card space-y-4 p-6 sm:p-7 lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-white">
            {isEditing ? 'Edit Certificate' : 'Add Certificate'}
          </h2>
          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-[#9f9f9f] hover:text-white"
            >
              <FiX className="h-3.5 w-3.5" />
              Cancel
            </button>
          )}
        </div>

        <input
          type="text"
          required
          placeholder="Certificate / Achievement Title *"
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
          className={inputCls}
        />

        <input
          type="text"
          placeholder="Issuer / Organization"
          value={draft.issuer}
          onChange={(e) => setDraft((p) => ({ ...p, issuer: e.target.value }))}
          className={inputCls}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Category (Hackathon / Java)"
            value={draft.category}
            onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))}
            className={inputCls}
          />
          <input
            type="text"
            placeholder="Date / Year"
            value={draft.year}
            onChange={(e) => setDraft((p) => ({ ...p, year: e.target.value }))}
            className={inputCls}
          />
        </div>

        <input
          type="text"
          placeholder="Credential ID"
          value={draft.credentialId}
          onChange={(e) => setDraft((p) => ({ ...p, credentialId: e.target.value }))}
          className={inputCls}
        />

        <textarea
          rows={3}
          placeholder="Description"
          value={draft.description}
          onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
          className={inputCls}
        />

        <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
          <label className="block text-xs font-medium text-[#9f9f9f]">
            Google Drive Link or Certificate Image
          </label>
          <input
            type="url"
            placeholder="https://drive.google.com/file/d/.../view"
            value={draft.driveLink}
            onChange={(e) => setDraft((p) => ({ ...p, driveLink: e.target.value }))}
            className={inputCls}
          />
          <div className="flex items-center justify-between gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#9f9f9f] hover:border-white/30 hover:text-white">
              <FiUpload className="h-3.5 w-3.5 text-[#5b78f6]" />
              Or Upload Certificate Image
              <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
            </label>
            {(draft.imageUrl || draft.driveLink) && (
              <button
                type="button"
                onClick={() => setDraft((p) => ({ ...p, imageUrl: '', driveLink: '' }))}
                className="text-xs text-rose-400 hover:text-rose-300"
              >
                Clear Media
              </button>
            )}
          </div>
          {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Certificate preview"
              className="mt-2 h-28 w-full rounded-xl object-cover"
            />
          )}
        </div>

        <MagneticButton type="submit" className="w-full py-2.5">
          <FiPlus className="h-4 w-4" />
          {isEditing ? 'Save Certificate' : 'Add Certificate'}
        </MagneticButton>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {certificates.map((cert) => {
          const thumb = resolveMediaUrl(cert.imageUrl || cert.driveLink);
          return (
            <div
              key={cert.id}
              className="bento-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                {thumb ? (
                  <img
                    src={thumb}
                    alt={cert.title}
                    className="h-16 w-20 shrink-0 rounded-xl border border-white/10 object-cover"
                  />
                ) : (
                  <span className="inline-flex h-14 w-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#5b78f6]/15 text-[#5b78f6]">
                    <FiAward className="h-6 w-6" />
                  </span>
                )}
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b78f6]">
                    {cert.category} • {cert.year}
                  </span>
                  <h3 className="text-base font-medium text-white">{cert.title}</h3>
                  <p className="text-xs text-[#9f9f9f]">{cert.issuer}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(cert)}
                  aria-label={`Edit ${cert.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] hover:text-white"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteCertificate(cert.id);
                    onNotify(`Deleted "${cert.title}".`);
                  }}
                  aria-label={`Delete ${cert.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-rose-400 hover:bg-rose-500/15"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
