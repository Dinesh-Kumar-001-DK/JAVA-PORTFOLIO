import { useState } from 'react';
import { FiEdit2, FiImage, FiPlus, FiTrash2, FiUpload, FiX } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import { readFileAsDataUrl, resolveMediaUrl } from '../../utils/driveImage';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

const blankProject = () => ({
  id: `proj-${Date.now()}`,
  title: '',
  category: 'Spring Boot',
  year: new Date().getFullYear().toString(),
  tagline: '',
  description: '',
  stackText: 'Java, Spring Boot, React.js',
  metrics: '',
  liveUrl: '',
  repoUrl: '',
  imageUrl: '',
  accentFrom: '#5b78f6',
  accentTo: '#38bdf8',
});

export default function ProjectsAdminTab({ onNotify }) {
  const { projects, upsertProject, deleteProject } = usePortfolio();
  const [draft, setDraft] = useState(blankProject);
  const [isEditing, setIsEditing] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const startEdit = (project) => {
    setDraft({
      ...project,
      stackText: (project.stack || []).join(', '),
      imageUrl: project.imageUrl || '',
    });
    setIsEditing(true);
    setUploadError('');
  };

  const resetForm = () => {
    setDraft(blankProject());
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

    const stack = draft.stackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    upsertProject({
      id: draft.id,
      title: draft.title.trim(),
      category: draft.category.trim() || 'Spring Boot',
      year: draft.year.trim() || '2026',
      tagline: draft.tagline.trim(),
      description: draft.description.trim(),
      stack,
      metrics: draft.metrics.trim() || stack.slice(0, 3).join(' • '),
      liveUrl: draft.liveUrl.trim() || 'https://github.com/Dinesh-Kumar-001-DK',
      repoUrl: draft.repoUrl.trim() || 'https://github.com/Dinesh-Kumar-001-DK',
      imageUrl: draft.imageUrl.trim(),
      accentFrom: draft.accentFrom || '#5b78f6',
      accentTo: draft.accentTo || '#38bdf8',
    });

    onNotify(isEditing ? `Updated project "${draft.title}".` : `Added project "${draft.title}".`);
    resetForm();
  };

  const previewImg = resolveMediaUrl(draft.imageUrl);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Add / Edit Project Form */}
      <form onSubmit={handleSubmit} className="bento-card space-y-4 p-6 sm:p-7 lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-white">
            {isEditing ? 'Edit Project' : 'Add Project'}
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
          placeholder="Project Title *"
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
          className={inputCls}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Category (e.g. Spring Boot)"
            value={draft.category}
            onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))}
            className={inputCls}
          />
          <input
            type="text"
            placeholder="Year (e.g. 2026)"
            value={draft.year}
            onChange={(e) => setDraft((p) => ({ ...p, year: e.target.value }))}
            className={inputCls}
          />
        </div>

        <input
          type="text"
          placeholder="Short Tagline"
          value={draft.tagline}
          onChange={(e) => setDraft((p) => ({ ...p, tagline: e.target.value }))}
          className={inputCls}
        />

        <textarea
          rows={3}
          placeholder="Detailed Project Description"
          value={draft.description}
          onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
          className={inputCls}
        />

        <input
          type="text"
          placeholder="Tech Stack (comma separated: Java, Spring Boot, React.js)"
          value={draft.stackText}
          onChange={(e) => setDraft((p) => ({ ...p, stackText: e.target.value }))}
          className={inputCls}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="url"
            placeholder="Live Demo URL"
            value={draft.liveUrl}
            onChange={(e) => setDraft((p) => ({ ...p, liveUrl: e.target.value }))}
            className={inputCls}
          />
          <input
            type="url"
            placeholder="GitHub Repo URL"
            value={draft.repoUrl}
            onChange={(e) => setDraft((p) => ({ ...p, repoUrl: e.target.value }))}
            className={inputCls}
          />
        </div>

        {/* Project Image URL or Upload */}
        <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
          <label className="flex items-center gap-2 text-xs font-medium text-[#9f9f9f]">
            <FiImage className="h-3.5 w-3.5 text-[#5b78f6]" />
            Project Image (URL, Google Drive link, or Upload)
          </label>
          <input
            type="text"
            placeholder="https://... or Google Drive share link"
            value={draft.imageUrl.startsWith('data:') ? 'Uploaded Image (Base64)' : draft.imageUrl}
            onChange={(e) => setDraft((p) => ({ ...p, imageUrl: e.target.value }))}
            className={inputCls}
          />
          <div className="flex items-center justify-between gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#9f9f9f] hover:border-white/30 hover:text-white">
              <FiUpload className="h-3.5 w-3.5 text-[#5b78f6]" />
              Upload Image
              <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
            </label>
            {draft.imageUrl && (
              <button
                type="button"
                onClick={() => setDraft((p) => ({ ...p, imageUrl: '' }))}
                className="text-xs text-rose-400 hover:text-rose-300"
              >
                Clear Image
              </button>
            )}
          </div>
          {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
          {previewImg && (
            <img
              src={previewImg}
              alt="Project preview"
              className="mt-2 h-28 w-full rounded-xl object-cover"
            />
          )}
        </div>

        <MagneticButton type="submit" className="w-full py-2.5">
          <FiPlus className="h-4 w-4" />
          {isEditing ? 'Save Project Changes' : 'Add Project'}
        </MagneticButton>
      </form>

      {/* Existing Projects List */}
      <div className="space-y-4 lg:col-span-7">
        {projects.map((project) => {
          const thumb = resolveMediaUrl(project.imageUrl);
          return (
            <div
              key={project.id}
              className="bento-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                {thumb ? (
                  <img
                    src={thumb}
                    alt={project.title}
                    className="h-16 w-20 shrink-0 rounded-xl border border-white/10 object-cover"
                  />
                ) : (
                  <div
                    className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border border-white/10 text-xs font-medium text-white/70"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentFrom || '#5b78f6'}44, ${project.accentTo || '#38bdf8'}22)`,
                    }}
                  >
                    {project.year}
                  </div>
                )}

                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b78f6]">
                    {project.category}
                  </span>
                  <h3 className="text-base font-medium text-white">{project.title}</h3>
                  <p className="line-clamp-1 text-xs text-[#9f9f9f]">{project.tagline}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  aria-label={`Edit ${project.title}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] hover:text-white"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProject(project.id);
                    onNotify(`Deleted project "${project.title}".`);
                  }}
                  aria-label={`Delete ${project.title}`}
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
