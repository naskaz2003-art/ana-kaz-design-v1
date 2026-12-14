// Case study files: src/data/cases/<case>.json (English, with all pictures and settings)
// and src/data/cases/ru/<case>.json (Russian texts only). The Russian file is laid over the English one:
// blocks, items and fields are matched by their position, so pictures, ratios and sliders come from the English file.
import type { Locale } from './i18n';

export type Field = { label: string; value: string; hint?: string | string[] };
export type Slide = { image: string; imageAlt?: string };
export type Img = { image?: string; imageAlt?: string; caption?: string; slides?: Slide[]; slideSeconds?: number; info?: string | string[] };
export type GalleryItem = Img & { ratio?: string; width?: number };
export type Block =
  | { type: 'text'; heading: string; eyebrow?: string; layout?: 'wide' | 'default'; lead?: string; context?: string; paragraphs?: string[]; notes?: string[]; fields?: Field[] }
  | ({ type: 'image'; ratio: string } & Img)
  | { type: 'summary'; label: string; fields: Field[] }
  | { type: 'gallery'; ratio?: string; columns?: number; items: GalleryItem[] }
  | { type: 'band'; ratio: string; items: (Slide & { label?: string })[]; banner?: Slide & { ratio: string }; spotlight?: boolean };
export type CaseData = {
  title: string;
  breadcrumb?: string;
  hero: { image: string; imageAlt: string; subtitle?: string };
  meta: Field[];
  blocks: Block[];
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Like merge in i18n.ts, but lists of objects are merged item by item (lists of texts are replaced). */
function overlay(base: unknown, over: unknown): unknown {
  if (over === undefined) return base;
  if (Array.isArray(base) && Array.isArray(over) && base.some(isObject)) {
    return base.map((item, i) => overlay(item, over[i]));
  }
  if (isObject(base) && isObject(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(over)) out[k] = overlay(base[k], v);
    return out;
  }
  return over;
}

const en = import.meta.glob<{ default: CaseData }>('../data/cases/*.json', { eager: true });
const ru = import.meta.glob<{ default: unknown }>('../data/cases/ru/*.json', { eager: true });

export function caseEntries(locale: Locale) {
  return Object.entries(en).map(([path, mod]) => {
    const slug = path.split('/').pop()!.replace(/\.json$/, '');
    const translation = locale === 'ru' ? ru[`../data/cases/ru/${slug}.json`]?.default : undefined;
    return { slug, data: (translation ? overlay(mod.default, translation) : mod.default) as CaseData };
  });
}
