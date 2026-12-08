import { withBase } from './base';

export type Locale = 'en' | 'zh';

function withoutBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return pathname.slice(base.length) || '/';
  }
  return pathname;
}

export function getLocale(pathname: string): Locale {
  return /^\/zh(?:\/|$)/.test(withoutBase(pathname)) ? 'zh' : 'en';
}

/** Convert a page URL to its equivalent in the selected language. */
export function localePath(pathname: string, locale: Locale): string {
  if (!pathname.startsWith('/') || pathname.startsWith('//')) return pathname;
  const path = withoutBase(pathname).replace(/^\/zh(?=\/|$)/, '') || '/';
  if (/^\/404(?:\.html|\/)?$/.test(path)) {
    return withBase(locale === 'zh' ? '/zh/404/' : '/404.html');
  }
  return withBase(`${locale === 'zh' ? '/zh' : ''}${path}`);
}
