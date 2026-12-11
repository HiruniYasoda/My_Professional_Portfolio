// Proficiency tiers used instead of arbitrary percentages
export type ProficiencyLevel = 'Familiar' | 'Intermediate' | 'Proficient' | 'Advanced';

// Available default categories for filtering and organizing skills
export const SKILL_CATEGORIES = [
  'Frontend',
  'Programming Languages',
  'Backend',
  'Database',
  'AI & ML',
  'DevOps & Cloud',
  'Design & Creative Tools',
  'Tools',
] as const;

// Represents a single skill card item displayed in the Skills grid
export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: ProficiencyLevel;
  description: string;
  featured?: boolean;
  iconKey?: string;
}

// Represents the entire Skills section payload saved in MongoDB
export interface SkillsSectionData {
  headerTitle: string;
  headerSubtitle: string;
  skills: SkillItem[];
}
