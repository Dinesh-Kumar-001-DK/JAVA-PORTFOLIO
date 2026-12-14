import { useState } from 'react';
import { FiEdit2, FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';
import MagneticButton from '../common/MagneticButton';

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-2.5 text-sm text-white placeholder-[#676767] focus:border-[#5b78f6] focus:outline-none';

const iconChoices = [
  { key: 'java', label: 'Java' },
  { key: 'springboot', label: 'Spring Boot' },
  { key: 'spring', label: 'Spring MVC / Cloud' },
  { key: 'jpa', label: 'JPA / Database' },
  { key: 'api', label: 'REST APIs' },
  { key: 'react', label: 'React.js' },
  { key: 'js', label: 'JavaScript (ES6)' },
  { key: 'html', label: 'HTML5' },
  { key: 'css', label: 'CSS3' },
  { key: 'mysql', label: 'MySQL' },
  { key: 'mongodb', label: 'MongoDB' },
  { key: 'git', label: 'Git / GitHub' },
  { key: 'postman', label: 'Postman' },
  { key: 'intellij', label: 'IntelliJ IDEA' },
  { key: 'vscode', label: 'VS Code' },
  { key: 'docker', label: 'Docker' },
  { key: 'vercel', label: 'Render / Vercel' },
  { key: 'oop', label: 'OOP / Code' },
  { key: 'dsa', label: 'DSA / Algorithms' },
  { key: 'team', label: 'Agile / Team' },
];

export default function SkillsAdminTab({ onNotify }) {
  const { skills, upsertSkillCategory, upsertSkillItem, deleteSkillItem } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState(
    () => skills[0]?.category || 'Languages, Frameworks & APIs'
  );
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDesc, setNewCategoryDesc] = useState('');

  const [draft, setDraft] = useState({
    name: '',
    level: 85,
    tag: '',
    iconKey: 'java',
  });
  const [editingOldName, setEditingOldName] = useState('');

  const activeCategoryObj = skills.find((c) => c.category === selectedCategory) || skills[0];

  const handleAddCategory = (event) => {
    event.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    upsertSkillCategory(trimmed, newCategoryDesc.trim() || 'Technical competencies.');
    setSelectedCategory(trimmed);
    setNewCategoryName('');
    setNewCategoryDesc('');
    onNotify(`Added skill category "${trimmed}".`);
  };

  const handleSkillSubmit = (event) => {
    event.preventDefault();
    if (!draft.name.trim() || !activeCategoryObj) return;

    upsertSkillItem(
      activeCategoryObj.category,
      {
        name: draft.name.trim(),
        level: Math.min(100, Math.max(1, Number(draft.level) || 85)),
        tag: draft.tag.trim() || 'Skill',
        iconKey: draft.iconKey || 'oop',
      },
      editingOldName || undefined
    );

    onNotify(
      editingOldName
        ? `Updated skill "${draft.name}".`
        : `Added "${draft.name}" to ${activeCategoryObj.category}.`
    );
    setDraft({ name: '', level: 85, tag: '', iconKey: 'java' });
    setEditingOldName('');
  };

  const startEdit = (item) => {
    setDraft({
      name: item.name,
      level: item.level,
      tag: item.tag || '',
      iconKey: item.iconKey || 'oop',
    });
    setEditingOldName(item.name);
  };

  return (
    <div className="space-y-6">
      {/* Category Selector & New Category */}
      <div className="bento-card p-6 sm:p-7">
        <div className="mb-4 flex flex-wrap gap-2">
          {skills.map((cat) => (
            <button
              key={cat.category}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.category);
                setEditingOldName('');
                setDraft({ name: '', level: 85, tag: '', iconKey: 'java' });
              }}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                activeCategoryObj?.category === cat.category
                  ? 'border-[#5b78f6] bg-[#5b78f6] text-white'
                  : 'border-white/10 bg-[#181818] text-[#9f9f9f] hover:text-white'
              }`}
            >
              {cat.category} ({cat.items.length})
            </button>
          ))}
        </div>

        <form onSubmit={handleAddCategory} className="grid grid-cols-1 gap-3 border-t border-white/8 pt-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="New Category Name (optional)"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className={inputCls}
          />
          <input
            type="text"
            placeholder="Category Description"
            value={newCategoryDesc}
            onChange={(e) => setNewCategoryDesc(e.target.value)}
            className={inputCls}
          />
          <MagneticButton type="submit" className="py-2.5">
            <FiPlus className="h-4 w-4" />
            Create Category
          </MagneticButton>
        </form>
      </div>

      {/* Add / Edit Skill + List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSkillSubmit} className="bento-card space-y-4 p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-white">
              {editingOldName ? 'Edit Skill' : 'Add Skill'}
            </h2>
            {editingOldName && (
              <button
                type="button"
                onClick={() => {
                  setEditingOldName('');
                  setDraft({ name: '', level: 85, tag: '', iconKey: 'java' });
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
            placeholder="Skill Name (e.g. Core Java) *"
            value={draft.name}
            onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
            className={inputCls}
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Subtitle Tag (e.g. Framework)"
              value={draft.tag}
              onChange={(e) => setDraft((p) => ({ ...p, tag: e.target.value }))}
              className={inputCls}
            />
            <input
              type="number"
              min={1}
              max={100}
              placeholder="Proficiency %"
              value={draft.level}
              onChange={(e) => setDraft((p) => ({ ...p, level: e.target.value }))}
              className={inputCls}
            />
          </div>

          <div>
            <label htmlFor="skill-icon-select" className="mb-1.5 block text-xs text-[#9f9f9f]">
              Skill Icon
            </label>
            <select
              id="skill-icon-select"
              value={draft.iconKey}
              onChange={(e) => setDraft((p) => ({ ...p, iconKey: e.target.value }))}
              className={inputCls}
            >
              {iconChoices.map((opt) => (
                <option key={opt.key} value={opt.key} className="bg-[#141414]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <MagneticButton type="submit" className="w-full py-2.5">
            <FiPlus className="h-4 w-4" />
            {editingOldName ? 'Save Skill Changes' : 'Add Skill'}
          </MagneticButton>
        </form>

        <div className="space-y-3 lg:col-span-7">
          {(activeCategoryObj?.items || []).map((item) => (
            <div
              key={item.name}
              className="bento-card flex items-center justify-between gap-4 p-4 sm:px-5"
            >
              <div>
                <h3 className="text-sm font-medium text-white sm:text-base">{item.name}</h3>
                <p className="text-xs text-[#9f9f9f]">
                  {item.tag} • {item.level}% • Icon: {item.iconKey}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  aria-label={`Edit ${item.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#9f9f9f] hover:text-white"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteSkillItem(activeCategoryObj.category, item.name);
                    onNotify(`Deleted skill "${item.name}".`);
                  }}
                  aria-label={`Delete ${item.name}`}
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
