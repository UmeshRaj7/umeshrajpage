// ─── Site & Author ───────────────────────────────────────────────
export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: {
    name: string;
    email: string;
    github: string;
    linkedin: string;
    medium: string;
    twitter?: string;
  };
}

// ─── Navigation ──────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

// ─── Profile ─────────────────────────────────────────────────────
export interface Profile {
  name: string;
  title: string;
  tagline: string;
  bio: string[];
  location: string;
  available: boolean;
  resumeUrl: string;
}

// ─── Experience ──────────────────────────────────────────────────
export type EmploymentType = "full-time" | "contract" | "freelance";

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  startDate: string;
  endDate: string | "Present";
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  stack: string[];
  type: EmploymentType;
}

// ─── Projects ────────────────────────────────────────────────────
export type ProjectCategory =
  | "mobile"
  | "web"
  | "backend"
  | "ai"
  | "open-source"
  | "other";

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  stack: string[];
  category: ProjectCategory;
  image?: string;
  androidUrl?: string;
  iosUrl?: string;
  webUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  outcome: string;
}

// ─── Open Source / Repos ─────────────────────────────────────────
export type RepoType = "personal" | "contribution" | "experiment";

export interface RepoItem {
  id: string;
  name: string;
  description: string;
  language: string;
  stars?: number;
  forks?: number;
  url: string;
  topics: string[];
  type: RepoType;
}

// ─── Articles / Writing ──────────────────────────────────────────
export type ArticlePlatform = "Medium" | "Dev.to" | "Hashnode" | "Other";

export interface ArticleItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  platform: ArticlePlatform;
  tags: string[];
  publishedAt: string;
  readTime: number;
}

// ─── Skills ──────────────────────────────────────────────────────
export type SkillLevel = "core" | "proficient" | "familiar";

export interface Skill {
  name: string;
  level: SkillLevel;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  icon?: string;
  skills: Skill[];
}

// ─── Personal ────────────────────────────────────────────────────
export interface PersonalItem {
  category: string;
  items: string[];
  icon?: string;
}

// ─── Social ──────────────────────────────────────────────────────
export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

// ─── About / Identity ────────────────────────────────────────────
export type CapabilityIcon =
  | "layers"
  | "server"
  | "users"
  | "cpu"
  | "layout-template"
  | "git-branch";

export interface Capability {
  iconKey: CapabilityIcon;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

// ─── Certifications ──────────────────────────────────────────────
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

// ─── Persona Mode (Lens) ─────────────────────────────────────────
export type PersonaMode = "recruiter" | "founder" | "client" | "technical";

export interface Persona {
  mode: PersonaMode;
  label: string;
  tagline: string;
  focusSections: string[];
}

// ─── Education ───────────────────────────────────────────────────
export interface Education {
  id: string;
  degree: string;
  shortName: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  percentage: number;
  description: string;
  highlights: string[];
}
