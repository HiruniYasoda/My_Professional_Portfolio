// Proficiency tiers used instead of arbitrary percentages
export type ProficiencyLevel =
  | 'Familiar'
  | 'Intermediate'
  | 'Proficient'
  | 'Advanced'
  | 'Enthusiast';

// Major career & personal tracks displayed in the top RoleFilterBar
export type CareerRole =
  | 'Full-Stack & SWE'
  | 'AI & ML Engineer'
  | 'Project Manager'
  | 'Business Analyst'
  | 'QA Engineer'
  | 'Hobbies';

// Ordered list of selectable roles for the top filter bar
export const CAREER_ROLES: CareerRole[] = [
  'Full-Stack & SWE',
  'AI & ML Engineer',
  'Project Manager',
  'Business Analyst',
  'QA Engineer',
  'Hobbies',
];

// Clean category names (roles can share category names like Programming Languages or Tools with role-specific skills)
export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Database',
  'Programming Languages',
  'AI Frameworks & LLMs',
  'ML & Data Science',
  'Functional Skills',
  'Methodologies',
  'BI & Data Analytics',
  'Governance & Reporting',
  'Programming & Validation',
  'DevOps & Cloud',
  'Design',
  'Hobbies',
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
  schemaVersion?: number;
  headerTitle: string;
  headerSubtitle: string;
  skills: SkillItem[];
}
