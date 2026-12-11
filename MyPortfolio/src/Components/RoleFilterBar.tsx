import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Bot, Briefcase, Code2, Heart, Kanban, ShieldCheck } from 'lucide-react';
import { CAREER_ROLES, CareerRole } from '../types/skills';

export type SelectedRoleFilter = 'All' | CareerRole;

interface RoleFilterBarProps {
  selectedRole: SelectedRoleFilter;
  onSelectRole: (role: SelectedRoleFilter) => void;
  totalCount: number;
  roleCounts: Record<CareerRole, number>;
}

/**
 * Returns a clean icon matching each career track in the top role switcher.
 */
function getRoleIcon(role: SelectedRoleFilter): React.ReactNode {
  switch (role) {
    case 'Full-Stack & SWE':
      return <Code2 size={15} />;
    case 'AI & ML Engineer':
      return <Bot size={15} />;
    case 'Project Manager':
      return <Kanban size={15} />;
    case 'Business Analyst':
      return <BarChart3 size={15} />;
    case 'QA Engineer':
      return <ShieldCheck size={14} />;
    case 'Hobbies':
      return <Heart size={14} />;
    case 'All':
    default:
      return <Briefcase size={14} />;
  }
}

/**
 * Top-level career role switcher with a glowing horizontal divider line
 * separating role tracks from domain category sub-filters below.
 */
export const RoleFilterBar: React.FC<RoleFilterBarProps> = ({
  selectedRole,
  onSelectRole,
  totalCount,
  roleCounts,
}) => {
  const tabs: { id: SelectedRoleFilter; label: string; count: number }[] = [
    { id: 'All', label: 'All Roles', count: totalCount },
    ...CAREER_ROLES.map((role) => ({
      id: role as SelectedRoleFilter,
      label: role,
      count: roleCounts[role] || 0,
    })),
  ];

  return (
    <div className="mb-8">
      {/* Subtle section kicker */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-purple-300/80">
          Career Role Focus
        </span>
        <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
          Select a role to tailor skills
        </span>
      </div>

      {/* Horizontal Role Tabs (Justified across full container width on Desktop, Centered wrap on Mobile) */}
      <div className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-2 pb-4">
        {tabs.map((tab) => {
          const isActive = selectedRole === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectRole(tab.id)}
              className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                isActive
                  ? 'text-white bg-purple-600/25 border border-purple-400/70 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                  : 'text-slate-400 bg-white/[0.03] border border-white/10 hover:text-white hover:border-purple-400/40'
              }`}
            >
              <span className={isActive ? 'text-purple-300' : 'text-slate-400'}>
                {getRoleIcon(tab.id)}
              </span>
              <span>{tab.label}</span>
              <span
                className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                  isActive
                    ? 'bg-purple-500/30 text-purple-200'
                    : 'bg-white/5 text-slate-500'
                }`}
              >
                {tab.count}
              </span>

              {isActive && (
                <motion.div
                  layoutId="activeCareerRoleLine"
                  className="absolute -bottom-[17px] left-3 right-3 h-[2px] bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 rounded-full shadow-[0_0_10px_#a855f7]"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Horizontal Glowing Divider Line separating Career Roles from Category Sub-Filters */}
      <div className="h-px w-full bg-gradient-to-r from-purple-500/40 via-purple-400/45 to-purple-500/40" />
    </div>
  );
};

export default RoleFilterBar;
