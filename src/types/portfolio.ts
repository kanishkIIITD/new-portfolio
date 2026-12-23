export type Theme = 'dark' | 'light';

export type SocialPlatform = 'github' | 'leetcode' | 'linkedin' | 'email';

export type ArchitectureDiagramId =
  | 'rce-architecture'
  | 'playdex-architecture'
  | 'playdex-schema'
  | 'bestiespeek-architecture'
  | 'miscrits-pipeline';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
  external: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  detail?: string;
}

export interface DiagramTab {
  id: ArchitectureDiagramId;
  label: string;
  caption: string;
}

export interface ArchitectureSection {
  heading: string;
  points: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  timeframe: string;
  roleLabel?: string;
  problem: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  previewDiagram: ArchitectureDiagramId;
  diagrams: DiagramTab[];
  metrics: ProjectMetric[];
  architectureSections: ArchitectureSection[];
  tradeoffs: string[];
  note?: string;
  isSideExperiment?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  engagement: string;
  dateRange: string;
  summary: string;
  bullets: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  dateRange: string;
  coursework: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface Profile {
  name: string;
  monogram: string;
  location: string;
  statusText: string;
  eyebrow: string;
  headline: string;
  summary: string;
  email: string;
  resumePath: string;
  resumeFileName: string;
  socialLinks: SocialLink[];
  heroStats: StatItem[];
}

export interface PortfolioData {
  profile: Profile;
  featuredProjects: Project[];
  sideExperiments: Project[];
  experience: ExperienceItem[];
  education: EducationItem;
  skillGroups: SkillGroup[];
  foundations: string[];
}
