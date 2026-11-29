/**
 * Small helpers for URLs, meta text and responsive images.
 */

/**
 * Netlify serves every page at its trailing-slash URL (`/press/`) and 301-redirects
 * `/press` there, so internal links and canonicals use the slash form directly.
 * Fragments and query strings are left alone (`/#fassade` stays as is).
 */
export function withSlash(path: string): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const [, base, rest] = match ?? ['', path, ''];
  if (base === '' || base.endsWith('/') || /\.[a-z0-9]+$/i.test(base)) return path;
  return `${base}/${rest}`;
}

/**
 * Shorten text to a search-friendly meta description (Google shows ~155 chars).
 * Prefers whole sentences, then falls back to a word boundary with an ellipsis.
 */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/<[^>]+>/g, '').replace(/\[\[|\]\]/g, '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= 60) return out.trim();
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '')}…`;
}

/** Names that don't title-case cleanly from the upper-case display form. */
const NAME_OVERRIDES: Record<string, string> = {
  DELOREANS: 'DeLoreans',
  ABBARAMA: 'ABBARAMA',
  'FURBABY & THE TIGHT SPACES': 'Furbaby & the Tight Spaces',
};

/** 'THE LAST VEGAS' -> 'The Last Vegas', for <title> and structured data. */
export function titleCaseName(name: string): string {
  if (NAME_OVERRIDES[name]) return NAME_OVERRIDES[name];
  return name
    .toLowerCase()
    .replace(/(^|\s)(\p{L})/gu, (_, space: string, ch: string) => space + ch.toUpperCase());
}

/**
 * Photos live in public/images at full camera size (often several MB). In production
 * they go through Netlify Image CDN, which resizes on request and serves AVIF/WebP
 * when the browser supports it. Locally the original file is used.
 */
const useCdn = import.meta.env.PROD;

export function imgUrl(src: string, width: number): string {
  if (!useCdn || !src.startsWith('/')) return src;
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

export const DEFAULT_WIDTHS = [480, 800, 1200, 1800];

export function imgSrcset(src: string, widths: number[] = DEFAULT_WIDTHS): string | undefined {
  if (!useCdn || !src.startsWith('/')) return undefined;
  return widths.map((w) => `${imgUrl(src, w)} ${w}w`).join(', ');
}
