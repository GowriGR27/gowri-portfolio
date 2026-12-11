export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  details?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'Code2' | 'Cpu' | 'CircuitBoard' | 'Radio' | 'Wrench' | 'Layers';
  accent: string;
  skills: {
    name: string;
    context?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Hardware & Wireless' | 'AI & Medical Imaging' | 'Optical Communication';
  period: string;
  teamSize: string;
  guide?: string;
  shortDescription: string;
  fullOverview: string;
  contribution: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl?: string; // Editable placeholder if unavailable
  visualTheme: 'rover' | 'cervifusion' | 'lifi';
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  scoreOrBadge?: string;
  imageDataUrl?: string; // Stored persistently when uploaded
  isCustom?: boolean;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
}