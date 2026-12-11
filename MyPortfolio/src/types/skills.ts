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
  | 'Hobbies & Design';

// Ordered list of selectable roles for the top filter bar
export const CAREER_ROLES: CareerRole[] = [
  'Full-Stack & SWE',
  'AI & ML Engineer',
  'Project Manager',
  'Business Analyst',
  'QA Engineer',
  'Hobbies & Design',
];

// Available categories for organizing and sub-filtering skills within each role
export const SKILL_CATEGORIES = [
  // Full-Stack & SWE
  'Frontend',
  'Backend',
  'Programming Languages',
  'Database',
  'DevOps & Cloud',
  'Tools',
  // AI & ML Engineer
  'AI Frameworks & LLMs',
  'ML & Data Science',
  'AI Languages',
  'AI & MLOps Tools',
  // Project Manager
  'PM Methodologies',
  'PM & Collaboration Tools',
  'Governance & Reporting',
  // Business Analyst
  'Analysis & Modeling',
  'BI & Data Analytics',
  'BA & Diagramming Tools',
  // QA Engineer
  'QA Methodologies',
  'Testing & Validation Tools',
  'Bug Tracking & QA Boards',
  // Hobbies & Design
  'Design',
  'Hobbies',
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
