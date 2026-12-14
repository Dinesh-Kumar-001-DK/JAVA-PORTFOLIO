import { useEffect, useState } from 'react';
import { FiCheck, FiExternalLink, FiFileText, FiTrash2, FiUpload } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import { readFileAsDataUrl } from '../../utils/driveImage';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

export default function ProfileAdminTab({ onNotify }) {
  const { profile, updateProfile } = usePortfolio();
  const [form, setForm] = useState(profile);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleEduField = (key, value) => {
    setForm((prev) => ({
      ...prev,
      educationSummary: { ...(prev.educationSummary || {}), [key]: value },
    }));
  };

  const handleStatField = (index, key, value) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.map((item, idx) =>
        idx === index ? { ...item, [key]: key === 'value' ? Number(value) || 0 : value } : item
      ),
    }));
  };

  const handleSocialField = (index, value) => {
    setForm((prev) => ({
      ...prev,
      socials: prev.socials.map((item, idx) => (idx === index ? { ...item, url: value } : item)),
    }));
  };

  const handleResumeUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await readFileAsDataUrl(file, 2.5);
      setForm((prev) => ({
        ...prev,
        resumeUrl: dataUrl,
        resumeFileName: file.name,
      }));
      onNotify(`Loaded resume file: ${file.name}. Click "Save Profile & Resume" to apply.`);
    } catch (err) {
      setUploadError(err.message);
    }
  };

  const handleSave = (event) => {
    event.preventDefault();
    updateProfile(form);
    onNotify('Profile, About, CGPA, and Resume details saved!');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Identity & About */}
      <div className="bento-card p-6 sm:p-7">
        <h2 className="mb-5 text-lg font-medium text-white">Identity &amp; About</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Navbar Brand</label>
            <input
              type="text"
              value={form.brand || ''}
              onChange={(e) => handleField('brand', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Role Headline</label>
            <input
              type="text"
              value={form.role || ''}
              onChange={(e) => handleField('role', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">First / Given Name</label>
            <input
              type="text"
              value={form.firstName || ''}
              onChange={(e) => handleField('firstName', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Last Name</label>
            <input
              type="text"
              value={form.lastName || ''}
              onChange={(e) => handleField('lastName', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Email</label>
            <input
              type="email"
              value={form.email || ''}
              onChange={(e) => handleField('email', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Phone</label>
            <input
              type="text"
              value={form.phone || ''}
              onChange={(e) => handleField('phone', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Location</label>
            <input
              type="text"
              value={form.location || ''}
              onChange={(e) => handleField('location', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Availability Badge</label>
            <input
              type="text"
              value={form.availability || ''}
              onChange={(e) => handleField('availability', e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">Hero Short Bio</label>
            <textarea
              rows={2}
              value={form.shortBio || ''}
              onChange={(e) => handleField('shortBio', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">About Full Summary</label>
            <textarea
              rows={4}
              value={form.fullBio || ''}
              onChange={(e) => handleField('fullBio', e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Resume Document */}
      <div className="bento-card p-6 sm:p-7">
        <div className="mb-4 flex items-center gap-2.5">
          <FiFileText className="h-5 w-5 text-[#5b78f6]" />
          <h2 className="text-lg font-medium text-white">Resume Document</h2>
        </div>
        <p className="mb-4 text-xs text-[#9f9f9f]">
          Paste a Google Drive / PDF link to your resume, or upload a PDF/DOCX file directly (under 2.5 MB). Visitors will see a Resume download/view button on Home &amp; About.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">
              Resume URL / Google Drive Share Link
            </label>
            <input
              type="text"
              value={
                form.resumeUrl?.startsWith('data:')
                  ? `Uploaded file: ${form.resumeFileName || 'Resume.pdf'}`
                  : form.resumeUrl || ''
              }
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  resumeUrl: e.target.value,
                  resumeFileName: '',
                }))
              }
              placeholder="https://drive.google.com/file/d/.../view"
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#9f9f9f]">
              Or Upload Resume File (PDF / DOC / Image)
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 bg-[#141414] px-4 py-2.5 text-sm text-[#9f9f9f] transition-colors hover:border-[#5b78f6] hover:text-white">
              <FiUpload className="h-4 w-4 text-[#5b78f6]" />
              <span>{form.resumeFileName ? form.resumeFileName : 'Choose Resume File'}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,image/*"
                onChange={handleResumeUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        {uploadError && <p className="mt-2 text-xs text-rose-400">{uploadError}</p>}

        {form.resumeUrl && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href={form.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={form.resumeFileName || undefined}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5b78f6] hover:underline"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              Preview / Download Resume
            </a>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, resumeUrl: '', resumeFileName: '' }))
              }
              className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300"
            >
              <FiTrash2 className="h-3.5 w-3.5" />
              Remove Resume
            </button>
          </div>
        )}
      </div>

      {/* Education & CGPA + Stats */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bento-card p-6 sm:p-7">
          <h2 className="mb-4 text-lg font-medium text-white">Education &amp; CGPA</h2>
          <div className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs text-[#9f9f9f]">Degree</label>
              <input
                type="text"
                value={form.educationSummary?.degree || ''}
                onChange={(e) => handleEduField('degree', e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#9f9f9f]">College / Institute</label>
              <input
                type="text"
                value={form.educationSummary?.college || ''}
                onChange={(e) => handleEduField('college', e.target.value)}
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-[#9f9f9f]">Year / Semester</label>
                <input
                  type="text"
                  value={form.educationSummary?.status || ''}
                  onChange={(e) => handleEduField('status', e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#9f9f9f]">CGPA</label>
                <input
                  type="text"
                  value={form.educationSummary?.cgpa || ''}
                  onChange={(e) => handleEduField('cgpa', e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bento-card p-6 sm:p-7">
          <h2 className="mb-4 text-lg font-medium text-white">Home Stats &amp; Social Links</h2>
          <div className="space-y-3">
            {(form.stats || []).map((stat, idx) => (
              <div key={stat.id} className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  step="0.01"
                  value={stat.value}
                  onChange={(e) => handleStatField(idx, 'value', e.target.value)}
                  className={inputCls}
                  aria-label={`${stat.label} value`}
                />
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => handleStatField(idx, 'label', e.target.value)}
                  className={`${inputCls} col-span-2`}
                  aria-label="Stat label"
                />
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2.5 border-t border-white/8 pt-4">
            {(form.socials || []).map((social, idx) => (
              <div key={social.name} className="flex items-center gap-3">
                <span className="w-20 text-xs font-medium text-[#9f9f9f]">{social.name}</span>
                <input
                  type="text"
                  value={social.url}
                  onChange={(e) => handleSocialField(idx, e.target.value)}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <MagneticButton type="submit" className="px-7 py-3">
          <FiCheck className="h-4 w-4" />
          Save Profile &amp; Resume
        </MagneticButton>
      </div>
    </form>
  );
}
