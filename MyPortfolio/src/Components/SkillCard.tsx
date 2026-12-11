import React from 'react';
import { motion } from 'framer-motion';
import { Star, Pencil } from 'lucide-react';
import { ProficiencyLevel, SkillItem } from '../types/skills';
import { renderSkillIcon } from '../utils/skillIcons';

interface SkillCardProps {
  skill: SkillItem;
  index?: number;
  isAdmin?: boolean;
  onEdit?: (skill: SkillItem) => void;
}

/**
 * Returns Tailwind classes for the proficiency tier badge so each level
 * stays clean, readable, and visually distinct without relying on percentages.
 */
function getLevelBadgeStyle(level: ProficiencyLevel): string {
  switch (level) {
    case 'Advanced':
      return 'bg-purple-500/15 text-purple-300 border-purple-400/35';
    case 'Proficient':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
    case 'Intermediate':
      return 'bg-white/10 text-slate-200 border-white/15';
    case 'Enthusiast':
      return 'bg-pink-500/15 text-pink-300 border-pink-400/35';
    case 'Familiar':
    default:
      return 'bg-slate-800/80 text-slate-300 border-slate-600/40';
  }
}

/**
 * Reusable card component that displays a single skill with its brand icon,
 * optional Featured badge, proficiency level, category subtitle, and summary.
 */
export const SkillCard: React.FC<SkillCardProps> = ({
  skill,
  index = 0,
  isAdmin = false,
  onEdit,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.03, 0.25) }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#13121c]/90 backdrop-blur-md border border-purple-500/20 hover:border-purple-400/50 p-6 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_0_28px_rgba(168,85,247,0.2)]"
    >
      {/* Top Row: Brand/Tool Icon on left, Featured & Level badges on right */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-purple-400/30 group-hover:scale-105 transition-all">
          {renderSkillIcon(skill.name, skill.iconKey, 28)}
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1.5">
            {skill.featured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/35">
                <Star size={11} className="fill-amber-300/30" />
                Featured
              </span>
            )}

            {isAdmin && onEdit && (
              <button
                type="button"
                onClick={() => onEdit(skill)}
                className="p-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white border border-purple-400/40 transition-all"
                title={`Edit ${skill.name}`}
              >
                <Pencil size={12} />
              </button>
            )}
          </div>

          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono tracking-wide border ${getLevelBadgeStyle(
              skill.level
            )}`}
          >
            {skill.level}
          </span>
        </div>
      </div>

      {/* Middle & Bottom: Skill Title, Category, and Description */}
      <div>
        <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
          {skill.name}
        </h3>
        <p className="text-xs font-mono text-slate-400 mt-1 mb-3">
          {skill.category}
        </p>
        <p className="text-sm text-slate-300/90 font-light leading-relaxed">
          {skill.description}
        </p>
      </div>
    </motion.div>
  );
};

export default SkillCard;
