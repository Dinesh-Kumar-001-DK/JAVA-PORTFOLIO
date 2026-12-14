import { useState } from 'react';
import { FiEdit2, FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

const blankEntry = (kind) => ({
  id: `${kind}-${Date.now()}`,
  period: '',
  role: '',
  organization: '',
  location: '',
  type: kind === 'education' ? 'Education' : 'Experience',
  summary: '',
  highlightsText: '',
});

export default function ExperienceAdminTab({ onNotify }) {
  const { experience, education, upsertTimelineItem, deleteTimelineItem } = usePortfolio();
  const [kind, setKind] = useState('experience');
  const [draft, setDraft] = useState(() => blankEntry('experience'));
  const [isEditing, setIsEditing] = useState(false);

  const items = kind === 'education' ? education : experience;

  const switchKind = (nextKind) => {
    setKind(nextKind);
    setDraft(blankEntry(nextKind));
    setIsEditing(false);
  };

  const startEdit = (entry) => {
    setDraft({ ...entry, highlightsText: (entry.highlights || []).join(', ') });
    setIsEditing(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.role.trim()) return;

    const highlights = draft.highlightsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    upsertTimelineItem(kind, {
      id: draft.id,
      period: draft.period.trim(),
      role: draft.role.trim(),
      organization: draft.organization.trim(),
      location: draft.location.trim(),
      type: kind === 'education' ? 'Education' : 'Experience',
      summary: draft.summary.trim(),
      highlights,
    });

    onNotify(isEditing ? `Updated "${draft.role}".` : `Added "${draft.role}".`);
    setDraft(blankEntry(kind));
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2.5">
        {['experience', 'education'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => switchKind(tab)}
            className={`rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
              kind === tab
                ? 'border-[#5b78f6] bg-[#5b78f6] text-white'
                : 'border-white/10 bg-[#181818] text-[#9f9f9f] hover:text-white'
            }`}
          >
            {tab === 'experience' ? 'Experience & Hackathons' : 'Education'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="bento-card space-y-4 p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">
              {isEditing ? 'Edit Entry' : `Add ${kind === 'education' ? 'Education' : 'Experience'}`}
            </h2>
            {isEditing && (
              <button
                type="button"
                onClick={() => {
                  setDraft(blankEntry(kind));
                  setIsEditing(false);
                }}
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
            placeholder={kind === 'education' ? 'Degree / Program *' : 'Role / Hackathon Title *'}
            value={draft.role}
            onChange={(e) => setDraft((p) => ({ ...p, role: e.target.value }))}
            className={inputCls}
          />
          <input
            type="text"
            placeholder={kind === 'education' ? 'College / University' : 'Organization / Event'}
            value={draft.organization}
            onChange={(e) => setDraft((p) => ({ ...p, organization: e.target.value }))}
            className={inputCls}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Period (e.g. 2025 — Present)"
              value={draft.period}
              onChange={(e) => setDraft((p) => ({ ...p, period: e.target.value }))}
              className={inputCls}
            />
            <input
              type="text"
              placeholder={kind === 'education' ? 'CGPA (e.g. CGPA: 8.14 / 10.00)' : 'Location'}
              value={draft.location}
              onChange={(e) => setDraft((p) => ({ ...p, location: e.target.value }))}
              className={inputCls}
            />
          </div>
          <textarea
            rows={3}
            placeholder="Summary"
            value={draft.summary}
            onChange={(e) => setDraft((p) => ({ ...p, summary: e.target.value }))}
            className={inputCls}
          />
          <input
            type="text"
            placeholder="Highlights (comma separated)"
            value={draft.highlightsText}
            onChange={(e) => setDraft((p) => ({ ...p, highlightsText: e.target.value }))}
            className={inputCls}
          />

          <MagneticButton type="submit" className="w-full py-2.5">
            <FiPlus className="h-4 w-4" />
            {isEditing ? 'Save Changes' : 'Add Entry'}
          </MagneticButton>
        </form>

        <div className="space-y-4 lg:col-span-7">
          {items.map((item) => (
            <div
              key={item.id}
              className="bento-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b78f6]">
                  {item.period} • {item.location}
                </span>
                <h3 className="text-base font-medium text-white">{item.role}</h3>
                <p className="text-xs text-[#9f9f9f]">{item.organization}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  aria-label={`Edit ${item.role}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] hover:text-white"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteTimelineItem(kind, item.id);
                    onNotify(`Deleted "${item.role}".`);
                  }}
                  aria-label={`Delete ${item.role}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-rose-400 hover:bg-rose-500/15"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
