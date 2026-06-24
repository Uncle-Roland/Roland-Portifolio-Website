export interface Skill {
  name: string;
  category: 'core' | 'cloud' | 'ai' | 'systems' | 'development';
  proficiency: number; // 0-100 percentage
  iconName: string;
  details: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'cloud' | 'ai';
  image: string; // fallback SVG CSS pattern or mockup styling
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  detailedDescription: string;
  keyFeatures: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string[];
  iconName: string;
  badge?: string;
}

export interface Coursework {
  name: string;
  description: string;
  skillsGained: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  status: 'Completed' | 'In Progress' | 'Preparing';
  date?: string;
  category: 'networking' | 'cybersecurity' | 'it-support';
  iconName: string;
  description: string;
}
