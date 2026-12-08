import yaml from 'js-yaml';

import rawExperience from './experience.yml?raw';

interface ExperienceEntry {
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
}

interface ExperienceData {
  education: (ExperienceEntry & { coursework?: string[]; honors?: string[] })[];
  research: (ExperienceEntry & { highlights: string[] })[];
  capabilities: { group: string; items: string[] }[];
}

export const experience = yaml.load(rawExperience) as ExperienceData;
