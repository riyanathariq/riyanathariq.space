export type Proficiency = 1 | 2 | 3 | 4 | 5;

export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  role: string;
  company: string;
  yearsOfExperience: string;
  education: string;
  educationDetail: string;
  location: string;
  phone: string;
  languages: string[];
  email: string;
  cvUrl: string;
  focus: string;
  socials: SocialLink[];
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  location: string;
  period: string;
  gpa?: string;
}

export interface Service {
  id: string;
  name: string;
  subdomain: string;
  url: string;
  description: string;
  cta: string;
  icon: "portfolio" | "tools" | "blog" | "labs" | "api" | "status";
  status: "live" | "coming-soon";
  accent: string;
}

export interface TechItem {
  name: string;
  proficiency: Proficiency;
  icon: string;
}

export interface TechCategory {
  id: string;
  title: string;
  items: TechItem[];
}

export interface SiteConfig {
  name: string;
  url: string;
  description: string;
  locale: string;
  author: string;
  builtWith: string[];
}
