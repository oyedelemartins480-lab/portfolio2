export type AccentTheme = 'amber' | 'cyan' | 'emerald' | 'violet';

export interface MilestoneItem {
  id: string;
  chapterNumber: string;
  year: string;
  role: string;
  company: string;
  location: string;
  tagline: string;
  story: string;
  takeaway: string;
  direction: 'left' | 'right' | 'scale';
  skills: string[];
  metrics: { label: string; value: string }[];
  visualType: 'telemetry' | 'workflow' | 'tokens';
  link?: string;
}

export interface SkillItem {
  name: string;
  category: 'core' | 'spatial' | 'systems' | 'craft';
  level: number; // 1-100
  experienceYears: string;
  description: string;
  iconName: string;
  featured?: boolean;
}

export interface OriginData {
  year: string;
  title: string;
  subtitle: string;
  story: string;
  sparkArtifacts: {
    label: string;
    detail: string;
    icon: string;
  }[];
  codeSnippet: string;
}

export interface CurrentPursuit {
  title: string;
  category: string;
  description: string;
  status: 'In Progress' | 'Researching' | 'Shipping Soon';
  progress: number;
}
