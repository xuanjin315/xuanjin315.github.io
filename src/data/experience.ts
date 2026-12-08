import type { Locale } from '@utils/i18n';
import yaml from 'js-yaml';

import rawExperience from './experience.yml?raw';
import rawExperienceZh from './experience.zh.yml?raw';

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

const experiences = {
  en: yaml.load(rawExperience) as ExperienceData,
  zh: yaml.load(rawExperienceZh) as ExperienceData,
};

export function getExperience(locale: Locale): ExperienceData {
  return experiences[locale];
}
