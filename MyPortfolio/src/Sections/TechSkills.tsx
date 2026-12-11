import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Pencil, Star } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useAdmin } from '../Context/AdminContext';
import { SkillCard } from '../Components/SkillCard';
import { RoleFilterBar, SelectedRoleFilter } from '../Components/RoleFilterBar';
import { SkillsEditModal } from '../Components/Admin/SkillsEditModal';
import { DEFAULT_SKILLS_DATA } from '../data/SkillsData';
import { CAREER_ROLES, CareerRole, SkillItem, SkillsSectionData } from '../types/skills';

/**
 * Technical Skills section displaying all skills in a filterable grid of SkillCards
 * with category pills, item counts, a Featured-only toggle, and admin CRUD support.
 */
const SkillsSection: React.FC = () => {
  const { isAdmin } = useAdmin();
  const [skillsData, setSkillsData] = useState<SkillsSectionData>(DEFAULT_SKILLS_DATA);
  const [selectedRole, setSelectedRole] = useState<SelectedRoleFilter>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [focusedSkillId, setFocusedSkillId] = useState<string | null>(null);

  // Sync state if DEFAULT_SKILLS_DATA schemaVersion bumps during local HMR
  useEffect(() => {
    if (skillsData.schemaVersion !== DEFAULT_SKILLS_DATA.schemaVersion) {
      setSkillsData(DEFAULT_SKILLS_DATA);
    }
  }, [skillsData.schemaVersion]);

  // Load saved skills from MongoDB on mount, keeping defaults as seamless fallback
  useEffect(() => {
    apiRequest<SkillsSectionData>('/skills')
      .then((serverData) => {
        if (
          serverData &&
          serverData.schemaVersion === 5 &&
          Array.isArray(serverData.skills) &&
          serverData.skills.length > 0
        ) {
          setSkillsData(serverData);
        }
      })
      .catch((err) => console.log('Using default skills fallback:', err));
  }, []);

  // Persist updated skills data to backend API
  const handleSave = async (updated: SkillsSectionData) => {
    setSkillsData(updated);
    try {
      await apiRequest('/skills', {
        method: 'PUT',
        body: JSON.stringify(updated),
      });
    } catch (err: any) {
      alert(err.message || 'Failed to save skills to database. Ensure you are logged in!');
    }
  };

  // Opens the edit modal focused on a specific skill card when clicked by an admin
  const handleEditSingleSkill = (skill: SkillItem) => {
    setFocusedSkillId(skill.id);
    setIsEditModalOpen(true);
  };

  // Switches the active career role and resets sub-category filter to 'All'
  const handleSelectRole = (role: SelectedRoleFilter) => {
    setSelectedRole(role);
    setSelectedCategory('All');
    if (role === 'Hobbies') {
      setFeaturedOnly(false);
    }
  };

  // Count how many skills apply to each career track
  const roleCounts = useMemo(() => {
    const counts = {} as Record<CareerRole, number>;
    for (const role of CAREER_ROLES) {
      counts[role] = skillsData.skills.filter((s) => (s.roles || []).includes(role)).length;
    }
    return counts;
  }, [skillsData.skills]);

  // First filter layer: skills matching the chosen Career Role
  const roleFilteredSkills = useMemo(() => {
    if (selectedRole === 'All') return skillsData.skills;
    return skillsData.skills.filter((skill) => (skill.roles || []).includes(selectedRole));
  }, [skillsData.skills, selectedRole]);

  // Second filter layer: derive category tabs and counts from the active role's skills
  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const skill of roleFilteredSkills) {
      counts.set(skill.category, (counts.get(skill.category) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [roleFilteredSkills]);

  // Final filtered list combining Role, Category, and Featured-only toggle
  const filteredSkills = useMemo(() => {
    return roleFilteredSkills.filter((skill) => {
      const matchesCategory =
        selectedCategory === 'All' || skill.category === selectedCategory;
      const matchesFeatured = !featuredOnly || Boolean(skill.featured);
      return matchesCategory && matchesFeatured;
    });
  }, [roleFilteredSkills, selectedCategory, featuredOnly]);

  // Restrict height to 3 rows with vertical scroll only in the lengthy "All Roles" view
  const shouldScrollAllGrid = selectedRole === 'All' && filteredSkills.length > 12;

  return (
    <section id="skills" className="relative min-h-screen w-full bg-black overflow-hidden py-24">
      {/* Admin Skills Modal */}
      <SkillsEditModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setFocusedSkillId(null);
        }}
        initialData={skillsData}
        onSave={handleSave}
        initialFocusSkillId={focusedSkillId}
      />

      {/* Background Subtle Purple Dome */}
      <motion.div
        className="absolute top-[-45vw] left-1/2 transform -translate-x-1/2 w-[90vw] h-[90vw] rounded-full border-[2px] border-purple-900/40 bg-transparent z-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 60px rgba(168,85,247,0.15), 0 0 60px rgba(168,85,247,0.15)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 relative">
          {isAdmin && (
            <div className="mb-4 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setFocusedSkillId(null);
                  setIsEditModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-purple-600 border border-purple-400/50 text-white shadow-[0_0_20px_rgba(168,85,247,0.7)] hover:scale-105 hover:bg-purple-500 transition-all flex items-center gap-1.5 text-xs font-bold z-30"
                title="Manage Skills"
              >
                <Pencil size={14} />
                <span>Edit Skills</span>
              </button>
            </div>
          )}

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            {skillsData.headerTitle.includes('Skills') ? (
              <>
                {skillsData.headerTitle.replace('Skills', '').trim()}{' '}
                <span className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                  Skills
                </span>
              </>
            ) : (
              skillsData.headerTitle
            )}
          </motion.h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            {skillsData.headerSubtitle}
          </p>
        </div>

        {/* Tier 1: Major Career Role Switcher with Horizontal Divider */}
        <RoleFilterBar
          selectedRole={selectedRole}
          onSelectRole={handleSelectRole}
          totalCount={skillsData.skills.length}
          roleCounts={roleCounts}
        />

        {/* Tier 2: Single-Line Category Sub-Filters + Featured Only (hidden for Hobbies) */}
        {selectedRole !== 'Hobbies' && (
          <div className="flex flex-col gap-3 mb-10">
            {/* Category Pills Row: single clean horizontal line on desktop, zero scrollbars */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 border transition-all duration-200 ${
                  selectedCategory === 'All'
                    ? 'bg-purple-500/25 text-purple-200 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                    : 'bg-[#13121c]/80 text-slate-300 border-white/10 hover:border-purple-400/40 hover:text-white'
                }`}
              >
                <Layers size={12} />
                <span>All</span>
                <span className="text-[10px] opacity-75 font-mono">
                  {roleFilteredSkills.length}
                </span>
              </button>

              {selectedRole !== 'All' &&
                categoryCounts.map(({ name, count }) => {
                  const isActive = selectedCategory === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedCategory(name)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 border transition-all duration-200 ${
                        isActive
                          ? 'bg-purple-500/25 text-purple-200 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.35)]'
                          : 'bg-[#13121c]/80 text-slate-300 border-white/10 hover:border-purple-400/40 hover:text-white'
                      }`}
                    >
                      <span>{name}</span>
                      <span className="text-[10px] opacity-70 font-mono">{count}</span>
                    </button>
                  );
                })}
            </div>

            {/* Secondary Filter Row: Featured Only */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => setFeaturedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-medium border transition-all duration-200 ${
                  featuredOnly
                    ? 'bg-amber-500/20 text-amber-300 border-amber-400/50 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                    : 'bg-[#13121c]/80 text-slate-400 border-white/10 hover:text-amber-300 hover:border-amber-400/40'
                }`}
              >
                <Star size={12} className={featuredOnly ? 'fill-amber-300' : ''} />
                <span>Featured Only</span>
              </button>
            </div>
          </div>
        )}

        {/* Skills Cards Grid */}
        {filteredSkills.length > 0 ? (
          <div>
            <div
              className={
                shouldScrollAllGrid
                  ? 'max-h-[690px] overflow-y-auto pr-2 pt-1 pb-2 dark-skills-scrollbar'
                  : ''
              }
            >
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill, idx) => (
                    <SkillCard
                      key={skill.id}
                      skill={skill}
                      index={idx}
                      isAdmin={isAdmin}
                      onEdit={handleEditSingleSkill}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>

            {shouldScrollAllGrid && (
              <p className="text-center text-[11px] font-mono text-slate-500 mt-3">
                Showing {filteredSkills.length} skills — scroll inside to view all, or pick a career role above
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center rounded-2xl border border-purple-500/20 bg-white/[0.02]">
            <p className="text-slate-400 text-sm mb-3">
              No skills match the selected filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedRole('All');
                setSelectedCategory('All');
                setFeaturedOnly(false);
              }}
              className="px-4 py-2 rounded-full bg-purple-600/20 border border-purple-400/40 text-purple-300 text-xs font-semibold hover:bg-purple-600/30 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
