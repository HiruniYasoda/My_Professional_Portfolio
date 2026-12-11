// Proficiency tiers used instead of arbitrary percentages
export type ProficiencyLevel = 'Familiar' | 'Intermediate' | 'Proficient' | 'Advanced';

// Major career tracks aligned with Hiruni's target roles
export type CareerRole =
  | 'Full-Stack & SWE'
  | 'AI & ML Engineer'
  | 'Project Manager'
  | 'Business Analyst'
  | 'QA Engineer';

// Ordered list of selectable career roles for the top filter bar
export const CAREER_ROLES: CareerRole[] = [
  'Full-Stack & SWE',
  'AI & ML Engineer',
  'Project Manager',
  'Business Analyst',
  'QA Engineer',
];

// Available categories for organizing and sub-filtering skills
export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Programming Languages',
  'Database',
  'AI & ML',
  'PM & Agile',
  'Business Analysis & BI',
  'QA & Testing',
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
  roles?: CareerRole[];
}

// Represents the entire Skills section payload saved in MongoDB
export interface SkillsSectionData {
  headerTitle: string;
  headerSubtitle: string;
  skills: SkillItem[];
}
