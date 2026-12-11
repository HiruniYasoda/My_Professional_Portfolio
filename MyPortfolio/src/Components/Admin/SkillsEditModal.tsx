import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Sparkles, Plus, Trash2, Star, Layers } from 'lucide-react';
import {
  CAREER_ROLES,
  CareerRole,
  ProficiencyLevel,
  SKILL_CATEGORIES,
  SkillItem,
  SkillsSectionData,
} from '../../types/skills';
import { renderSkillIcon, SKILL_ICON_OPTIONS } from '../../utils/skillIcons';

export type { SkillItem, SkillsSectionData, ProficiencyLevel };

interface SkillsEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: SkillsSectionData;
  onSave: (updatedData: SkillsSectionData) => void;
  initialFocusSkillId?: string | null;
}

const PROFICIENCY_LEVELS: ProficiencyLevel[] = [
  'Familiar',
  'Intermediate',
  'Proficient',
  'Advanced',
  'Enthusiast',
];

/**
 * Admin modal for managing the Skills section header and individual skill cards
 * (category, proficiency tier, featured badge, icon, and description).
 */
export const SkillsEditModal: React.FC<SkillsEditModalProps> = ({
  isOpen,
  onClose,
  initialData,
  onSave,
  initialFocusSkillId = null,
}) => {
  const [headerTitle, setHeaderTitle] = useState(initialData.headerTitle || 'My Skills');
  const [headerSubtitle, setHeaderSubtitle] = useState(initialData.headerSubtitle || '');
  const [skills, setSkills] = useState<SkillItem[]>(initialData.skills || []);
  const [modalCategoryFilter, setModalCategoryFilter] = useState<string>('All');

  // Sync local modal state whenever the modal opens or fresh server data arrives
  useEffect(() => {
    if (isOpen) {
      setHeaderTitle(initialData.headerTitle || 'My Skills');
      setHeaderSubtitle(initialData.headerSubtitle || '');
      setSkills(initialData.skills || []);

      if (initialFocusSkillId) {
        const target = (initialData.skills || []).find((s) => s.id === initialFocusSkillId);
        setModalCategoryFilter(target ? target.category : 'All');
      } else {
        setModalCategoryFilter('All');
      }
    }
  }, [isOpen, initialData, initialFocusSkillId]);

  if (!isOpen) return null;

  // Adds a blank skill card at the top of the list so it can be edited immediately
  const handleAddSkill = () => {
    const defaultCategory =
      modalCategoryFilter !== 'All' ? modalCategoryFilter : SKILL_CATEGORIES[0];

    const newSkill: SkillItem = {
      id: `sk-${Date.now()}`,
      name: '',
      category: defaultCategory,
      level: 'Intermediate',
      description: '',
      featured: false,
      iconKey: 'auto',
      roles: ['Full-Stack & SWE'],
    };
    setSkills([newSkill, ...skills]);
  };

  // Toggles a career role tag on a specific skill item
  const handleToggleRole = (id: string, role: CareerRole) => {
    setSkills((prev) =>
      prev.map((sk) => {
        if (sk.id !== id) return sk;
        const currentRoles = sk.roles || [];
        const hasRole = currentRoles.includes(role);
        const nextRoles = hasRole
          ? currentRoles.filter((r) => r !== role)
          : [...currentRoles, role];
        return { ...sk, roles: nextRoles };
      })
    );
  };

  // Removes a skill card while ensuring at least one skill stays in the section
  const handleRemoveSkill = (id: string) => {
    if (skills.length <= 1) {
      alert('You must keep at least one skill.');
      return;
    }
    setSkills(skills.filter((sk) => sk.id !== id));
  };

  // Updates a single field on a specific skill item
  const handleUpdateSkill = <K extends keyof SkillItem>(
    id: string,
    key: K,
    value: SkillItem[K]
  ) => {
    setSkills((prev) =>
      prev.map((sk) => (sk.id === id ? { ...sk, [key]: value } : sk))
    );
  };

  // Collect unique categories currently present plus standard categories
  const availableCategories = Array.from(
    new Set([...SKILL_CATEGORIES, ...skills.map((s) => s.category).filter(Boolean)])
  );

  const visibleSkills =
    modalCategoryFilter === 'All'
      ? skills
      : skills.filter((s) => s.category === modalCategoryFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedSkills = skills.map((sk) => ({
      ...sk,
      name: sk.name.trim() || 'Untitled Skill',
      category: sk.category.trim() || 'Tools',
      description: sk.description.trim(),
    }));

    onSave({
      schemaVersion: 4,
      headerTitle,
      headerSubtitle,
      skills: cleanedSkills,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#0b0b10] border border-purple-500/40 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(168,85,247,0.35)] my-8 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-all z-10"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-5 border-b border-purple-500/20 pb-4">
            <div className="p-2.5 bg-purple-500/20 rounded-xl text-purple-400">
              <Sparkles size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Manage Skills & Stack</h3>
              <p className="text-xs text-slate-400">
                Organize your tools by category, set proficiency tiers, and highlight featured skills.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 overflow-y-auto pr-1 custom-scrollbar">
            {/* Section Title & Subtitle */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/[0.03] border border-purple-500/20 p-4 rounded-2xl">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-purple-300 mb-1.5 block">
                  Section Title
                </label>
                <input
                  type="text"
                  required
                  value={headerTitle}
                  onChange={(e) => setHeaderTitle(e.target.value)}
                  className="w-full bg-black/50 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:border-purple-400"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-purple-300 mb-1.5 block">
                  Section Subtitle
                </label>
                <input
                  type="text"
                  required
                  value={headerSubtitle}
                  onChange={(e) => setHeaderSubtitle(e.target.value)}
                  className="w-full bg-black/50 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-sm focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            {/* Filter & Add Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setModalCategoryFilter('All')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    modalCategoryFilter === 'All'
                      ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                      : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  <Layers size={12} /> All ({skills.length})
                </button>
                {availableCategories.map((cat) => {
                  const count = skills.filter((s) => s.category === cat).length;
                  if (count === 0) return null;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setModalCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        modalCategoryFilter === cat
                          ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                          : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleAddSkill}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all"
              >
                <Plus size={14} /> Add Skill
              </button>
            </div>

            {/* Skills Editor List */}
            <div className="flex flex-col gap-3">
              {visibleSkills.map((sk) => {
                const isFocused = initialFocusSkillId === sk.id;
                return (
                  <div
                    key={sk.id}
                    className={`p-4 rounded-2xl border transition-all flex flex-col gap-3 ${
                      isFocused
                        ? 'bg-purple-950/30 border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.25)]'
                        : 'bg-white/[0.03] border-purple-500/20'
                    }`}
                  >
                    {/* Top Row: Icon Preview, Name, Featured Toggle, Delete */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center shrink-0">
                        {renderSkillIcon(sk.name, sk.iconKey, 22)}
                      </div>

                      <input
                        type="text"
                        required
                        value={sk.name}
                        onChange={(e) => handleUpdateSkill(sk.id, 'name', e.target.value)}
                        placeholder="Skill Name (e.g. React.js, Python, Figma)"
                        className="flex-1 min-w-[180px] bg-black/50 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-sm font-semibold focus:outline-none focus:border-purple-400"
                      />

                      <button
                        type="button"
                        onClick={() => handleUpdateSkill(sk.id, 'featured', !sk.featured)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          sk.featured
                            ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                            : 'bg-black/40 text-slate-400 border-white/10 hover:text-white'
                        }`}
                        title="Toggle Featured Badge"
                      >
                        <Star size={13} className={sk.featured ? 'fill-amber-300' : ''} />
                        Featured
                      </button>

                      {skills.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(sk.id)}
                          className="p-2 rounded-xl bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/20 transition-all"
                          title="Delete Skill"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>

                    {/* Middle Row: Category, Proficiency Level, Icon Selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                          Category
                        </label>
                        <select
                          value={sk.category}
                          onChange={(e) => handleUpdateSkill(sk.id, 'category', e.target.value)}
                          className="w-full bg-black/60 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-purple-400"
                        >
                          {availableCategories.map((cat) => (
                            <option key={cat} value={cat} className="bg-[#0b0b10]">
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                          Proficiency Level
                        </label>
                        <select
                          value={sk.level}
                          onChange={(e) =>
                            handleUpdateSkill(sk.id, 'level', e.target.value as ProficiencyLevel)
                          }
                          className="w-full bg-black/60 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-purple-400"
                        >
                          {PROFICIENCY_LEVELS.map((lvl) => (
                            <option key={lvl} value={lvl} className="bg-[#0b0b10]">
                              {lvl}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                          Tool / Language Icon
                        </label>
                        <select
                          value={sk.iconKey || 'auto'}
                          onChange={(e) => handleUpdateSkill(sk.id, 'iconKey', e.target.value)}
                          className="w-full bg-black/60 border border-purple-500/30 rounded-xl py-2 px-3 text-white text-xs focus:outline-none focus:border-purple-400"
                        >
                          {SKILL_ICON_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key} className="bg-[#0b0b10]">
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Career Role Tags */}
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 block">
                        Applicable Career Roles
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {CAREER_ROLES.map((role) => {
                          const isSelected = (sk.roles || []).includes(role);
                          return (
                            <button
                              key={role}
                              type="button"
                              onClick={() => handleToggleRole(sk.id, role)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                                isSelected
                                  ? 'bg-purple-600/30 text-purple-200 border-purple-400/60'
                                  : 'bg-black/40 text-slate-500 border-white/10 hover:text-slate-300'
                              }`}
                            >
                              {role}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Bottom Row: Short Description */}
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                        Short Description
                      </label>
                      <input
                        type="text"
                        required
                        value={sk.description}
                        onChange={(e) => handleUpdateSkill(sk.id, 'description', e.target.value)}
                        placeholder="Brief summary of how you use this technology..."
                        className="w-full bg-black/50 border border-purple-500/30 rounded-xl py-2 px-3 text-slate-200 text-xs focus:outline-none focus:border-purple-400"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t border-purple-500/20 sticky bottom-0 bg-[#0b0b10] pb-1">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:shadow-[0_0_35px_rgba(168,85,247,0.8)] transition-all flex items-center gap-2"
              >
                <Save size={16} /> Save Skills Changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
