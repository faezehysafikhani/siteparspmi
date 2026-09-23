export type Language = 'fa' | 'en';
export type ThemeMode = 'light' | 'dark' | 'glass-blue';

export type SectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'solutions'
  | 'projects'
  | 'training'
  | 'support'
  | 'support-installation'
  | 'support-tickets'
  | 'support-server'
  | 'contact'
  | 'settings';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  deliverables: string[];
  targetAudience: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'ppm' | 'pmis' | 'pmo' | 'control';
  benefits: string[];
  modules: string[];
}

export interface ProjectItem {
  id: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  year: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  level: string;
  duration: string;
  format: string;
  description: string;
  topics: string[];
  targetRoles: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
