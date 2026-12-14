import { useState } from 'react';
import { FiEdit2, FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

const blankService = () => ({
  id: `svc-${Date.now()}`,
  title: '',
  subtitle: '',
  iconKey: 'code',
  description: '',
  deliverablesText: '',
});

const serviceIcons = [
  { key: 'code', label: 'Code / Java Backend' },
  { key: 'layers', label: 'Layers / Frontend & UI' },
  { key: 'speed', label: 'Speed / Database & Perf' },
  { key: 'sparkles', label: 'Cloud / Docker & DevOps' },
];

export default function ServicesAdminTab({ onNotify }) {
  const { services, upsertService, deleteService } = usePortfolio();
  const [draft, setDraft] = useState(blankService);
  const [isEditing, setIsEditing] = useState(false);

  const startEdit = (service) => {
    setDraft({
      ...service,
      deliverablesText: (service.deliverables || []).join(', '),
    });
    setIsEditing(true);
  };

  const resetForm = () => {
    setDraft(blankService());
    setIsEditing(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.title.trim()) return;

    const deliverables = draft.deliverablesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    upsertService({
      id: draft.id,
      title: draft.title.trim(),
      subtitle: draft.subtitle.trim().toUpperCase() || 'CAPABILITY',
      iconKey: draft.iconKey || 'code',
      description: draft.description.trim(),
      deliverables,
    });

    onNotify(isEditing ? `Updated service "${draft.title}".` : `Added service "${draft.title}".`);
    resetForm();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="bento-card space-y-4 p-6 sm:p-7 lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-white">
            {isEditing ? 'Edit Service' : 'Add Service'}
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
          placeholder="Service Title (e.g. Java & Spring Boot APIs) *"
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
          className={inputCls}
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Subtitle (e.g. BACKEND)"
            value={draft.subtitle}
            onChange={(e) => setDraft((p) => ({ ...p, subtitle: e.target.value }))}
            className={inputCls}
          />
          <select
            value={draft.iconKey}
            onChange={(e) => setDraft((p) => ({ ...p, iconKey: e.target.value }))}
            className={inputCls}
            aria-label="Service Icon"
          >
            {serviceIcons.map((opt) => (
              <option key={opt.key} value={opt.key} className="bg-[#141414]">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <textarea
          rows={3}
          placeholder="Service Description"
          value={draft.description}
          onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
          className={inputCls}
        />

        <input
          type="text"
          placeholder="Deliverables (comma separated)"
          value={draft.deliverablesText}
          onChange={(e) => setDraft((p) => ({ ...p, deliverablesText: e.target.value }))}
          className={inputCls}
        />

        <MagneticButton type="submit" className="w-full py-2.5">
          <FiPlus className="h-4 w-4" />
          {isEditing ? 'Save Service Changes' : 'Add Service'}
        </MagneticButton>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {services.map((service) => (
          <div
            key={service.id}
            className="bento-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#5b78f6]">
                {service.subtitle}
              </span>
              <h3 className="text-base font-medium text-white">{service.title}</h3>
              <p className="line-clamp-2 text-xs text-[#9f9f9f]">{service.description}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => startEdit(service)}
                aria-label={`Edit ${service.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] hover:text-white"
              >
                <FiEdit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteService(service.id);
                  onNotify(`Deleted service "${service.title}".`);
                }}
                aria-label={`Delete ${service.title}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-rose-400 hover:bg-rose-500/15"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
