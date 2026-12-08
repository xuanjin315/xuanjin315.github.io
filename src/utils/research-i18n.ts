import { site } from '@config/site';
import type { CollectionEntry } from 'astro:content';

import type { Locale } from './i18n';

export function publicationLabels(locale: Locale) {
  return locale === 'zh'
    ? {
        forthcoming: '论文正在撰写中，预印本将于公开后在此列出。',
        abstract: '摘要',
        bibtex: 'BibTeX',
        supp: '补充材料',
        searchPlaceholder: '搜索论文…',
        noResults: '未找到匹配的论文。',
      }
    : site.publications.labels;
}

export function projectCopy(project: CollectionEntry<'projects'>, locale: Locale) {
  const { data } = project;
  const translation = locale === 'zh' ? data.zh : undefined;
  return {
    title: translation?.title ?? data.title,
    description: translation?.description ?? data.description,
    category: translation?.category ?? data.category,
    img_alt: translation?.img_alt ?? data.img_alt,
    paragraphs: translation?.paragraphs,
  };
}
