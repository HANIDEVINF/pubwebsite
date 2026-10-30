export type Language = 'en' | 'fr' | 'ar';

export type ServiceCategory = 'all' | 'websites' | 'mobile' | 'logiciel' | 'ai-automation';

export interface ProjectMetric {
  label: string;
  value: string;
  labelFr?: string;
  labelAr?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  titleFr?: string;
  titleAr?: string;
  category: 'websites' | 'mobile' | 'logiciel' | 'ai-automation';
  summary: string;
  summaryFr?: string;
  summaryAr?: string;
  fullDescription: string;
  client: string;
  tags: string[];
  metrics: ProjectMetric[];
  image: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  stars?: number;
  language?: string;
  source: 'preset' | 'github' | 'custom';
  featured?: boolean;
}

export interface ServiceItem {
  id: 'websites' | 'mobile' | 'logiciel' | 'ai-automation';
  title: string;
  titleFr: string;
  titleAr?: string;
  tagline: string;
  taglineFr: string;
  taglineAr?: string;
  description: string;
  descriptionFr: string;
  descriptionAr?: string;
  deliverables: string[];
  deliverablesFr: string[];
  deliverablesAr?: string[];
  technologies: string[];
  highlightMetric: {
    value: string;
    label: string;
    labelFr: string;
    labelAr?: string;
  };
  image: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  private: boolean;
  fork: boolean;
}

export interface EstimateOptions {
  serviceTypes: ('websites' | 'mobile' | 'logiciel' | 'ai-automation')[];
  scale: 'startup' | 'smb' | 'enterprise';
  timeline: 'urgent' | 'standard' | 'flexible';
  aiFeatures: string[];
  budgetRange: string;
}

export interface AutomationWorkflowNode {
  step: string;
  name: string;
  nameFr: string;
  nameAr?: string;
  description: string;
  descriptionFr: string;
  descriptionAr?: string;
  tech: string;
  status: 'idle' | 'running' | 'success';
}

export interface OpenSourceEngine {
  id: 'clinic-automation' | 'ecom-automation' | 'omnichannel-voice-ai';
  title: string;
  titleFr: string;
  titleAr?: string;
  subtitle: string;
  subtitleFr: string;
  subtitleAr?: string;
  category: 'clinic' | 'ecom' | 'omnichannel';
  primaryRepo: string;
  repoUrl: string;
  stars: string;
  channels: string[];
  modalities: ('Text' | 'Audio / Voice Notes' | 'Image OCR' | 'Realtime Calls')[];
  summary: string;
  summaryFr: string;
  summaryAr?: string;
  ecosystem: {
    name: string;
    repo: string;
    role: string;
    stars: string;
  }[];
  pipelineNodes: AutomationWorkflowNode[];
  envTemplate: string;
  dockerCompose: string;
  cliCloneScript: string;
}
