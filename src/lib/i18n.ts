// Two languages: English (main, at the root of the site) and Russian (under /ru/).
// Texts: src/data/site.json + src/data/site.ru.json, src/data/projects.json + src/data/projects.ru.json,
// src/data/cases/<case>.json + src/data/cases/ru/<case>.json.
// A Russian file only needs the fields that differ: anything missing there is taken from the English file.
import siteEn from '../data/site.json';
import siteRu from '../data/site.ru.json';
import projectsEn from '../data/projects.json';
import projectsRu from '../data/projects.ru.json';

export type Locale = 'en' | 'ru';
export const LOCALES: Locale[] = ['en', 'ru'];
export type Site = typeof siteEn;
export type Project = (typeof projectsEn)[number];

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Deep merge: objects are merged key by key, everything else (texts, lists) is replaced when present. */
export function merge<T>(base: T, over: unknown): T {
  if (!isObject(base) || !isObject(over)) return (over === undefined ? base : (over as T));
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(over)) out[key] = merge((base as Record<string, unknown>)[key], value);
  return out as T;
}

const baseUrl = () => import.meta.env.BASE_URL.replace(/\/$/, '');

/** Language of a page from its address: /ana-kaz-design-v1/ru/… → "ru". */
export function localeFrom(url: URL): Locale {
  const path = url.pathname.slice(baseUrl().length);
  return /^\/ru(\/|$)/.test(path) ? 'ru' : 'en';
}

export function getSite(locale: Locale): Site {
  return locale === 'ru' ? merge(siteEn, siteRu) : siteEn;
}

/** Cards of the home page; the Russian file follows the same order as the English one. */
export function getProjects(locale: Locale): Project[] {
  if (locale !== 'ru') return projectsEn;
  return projectsEn.map((p, i) => merge(p, (projectsRu as unknown[])[i] ?? {}));
}

/** Path of a page of this site in a language: ("projects/x/", "ru") → "ru/projects/x/". */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.replace(/^\//, '');
  return locale === 'ru' ? `ru/${clean}` : clean;
}

/** The same page in the other language (for the ENG / RU switch). */
export function switchUrl(url: URL, target: Locale): string {
  let path = url.pathname.slice(baseUrl().length).replace(/^\/ru(?=\/|$)/, '') || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  return `${baseUrl()}${target === 'ru' ? '/ru' : ''}${path}`;
}
