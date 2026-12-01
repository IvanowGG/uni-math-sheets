import katex from 'katex';
import type { Lang } from './types';

/**
 * Notation differs between Bulgarian and English textbooks (tg vs tan,
 * E vs I for the identity matrix), so formulas use neutral macros.
 */
export const MACROS: Record<Lang, Record<string, string>> = {
  bg: {
    '\\tg': '\\operatorname{tg}',
    '\\cotg': '\\operatorname{cotg}',
    '\\arctg': '\\operatorname{arctg}',
    '\\arccotg': '\\operatorname{arccotg}',
    '\\Id': 'E',
  },
  en: {
    '\\tg': '\\tan',
    '\\cotg': '\\cot',
    '\\arctg': '\\arctan',
    '\\arccotg': '\\operatorname{arccot}',
    '\\Id': 'I',
  },
};

export function renderTex(tex: string, lang: Lang, display = true): string {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    strict: 'error',
    output: 'html',
    macros: { ...MACROS[lang] },
  });
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Renders plain text that may contain inline math written as \( ... \). */
export function renderInline(text: string, lang: Lang): string {
  return text
    .split(/(\\\(.+?\\\))/)
    .map((part) => (part.startsWith('\\(') ? renderTex(part.slice(2, -2), lang, false) : escapeHtml(part)))
    .join('');
}

/** A plain-text version of a formula for the search index ("\frac{a}{b}" -> "a b"). */
export function texToSearchText(tex: string): string {
  return tex
    .replace(/\\(left|right|bigl|bigr|qquad|quad|,|;|!|\s)/g, ' ')
    .replace(/\\(begin|end)\{[a-z]+\*?\}/g, ' ')
    .replace(/\\([a-zA-Z]+)/g, ' $1 ')
    .replace(/[{}_^&\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
