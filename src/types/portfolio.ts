export type ProjectStatus = 'Live' | 'Completed' | 'In Progress' | 'Planned';

export type SkillTier = 'core' | 'supporting';

export interface NavItem {
  id: string;
  label: string;
}

export interface ProfileData {
  name: string;
  shortBrand: string;
  eyebrow: string;
  headlineLines: [string, string];
  subheadline: string;
  availabilityText: string;
  location: string;
  email: string;
  resumeUrl: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  contactFormEndpoint: string;
  about: {
    heading: string;
    paragraphs: string[];
    highlights: Array<{ label: string; value: string }>;
    interests: Array<{ title: string; detail: string }>;
  };
  contact: {
    heading: string;
    description: string;
  };
}

export interface SkillItem {
  name: string;
  tier: SkillTier;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  projectTitle: string;
  bullets: string[];
  technologies: string[];
}

export interface ArchitectureNode {
  layer: string;
  component: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  highlight: string;
  description: string;
  problemSolved: string;
  features: string[];
  agents?: string[];
  technologies: string[];
  architecture: ArchitectureNode[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface AchievementItem {
  id: string;
  placement: string;
  event: string;
  organization?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialDetail?: string;
  verificationUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  location: string;
}

export interface ConfiguredRepository {
  id: string;
  name: string;
  description: string;
  primaryLanguage: string;
  technologies: string[];
  status: ProjectStatus;
  repoUrl?: string;
}
