import yaml from 'js-yaml';

import rawExperience from './experience.yml?raw';

interface ExperienceEntry {
  title: string;
  role: string;
  location: string;
  period: string;
  summary: string;
}

interface ExperienceWithHighlights extends ExperienceEntry {
  highlights: string[];
}

interface ExperienceData {
  education: (ExperienceEntry & { coursework?: string[]; honors?: string[] })[];
  research: ExperienceWithHighlights[];
  leadership: ExperienceWithHighlights[];
  capabilities: { group: string; items: string[] }[];
}

export const experience = yaml.load(rawExperience) as ExperienceData;
