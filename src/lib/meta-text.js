/**
 * Keep generated <title> and meta descriptions inside what search results show
 * (about 60 and 160 characters), cutting on sentence or word boundaries.
 */
export const MAX_TITLE = 60;
export const MAX_DESCRIPTION = 160;

const BRAND_SUFFIX = /\s*\|\s*Futurebits(?:\s+\w+)?$/;

function cutAtWord(text, max) {
  if (text.length <= max) return text;
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = (lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice).replace(/[\s,;:–—-]+$/, "");
  return `${trimmed}…`;
}

export function fitDescription(text, max = MAX_DESCRIPTION) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  out = out.trim();
  return out.length >= 70 ? out : cutAtWord(clean, max);
}

export function fitTitle(text, max = MAX_TITLE) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const withoutBrand = clean.replace(BRAND_SUFFIX, "");
  if (withoutBrand.length <= max) return withoutBrand;
  return cutAtWord(withoutBrand, max);
}
