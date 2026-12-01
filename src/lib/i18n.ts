import type { Lang } from './types';

export const UI = {
  bg: {
    siteTitle: 'Математически пищови',
    tagline: 'Кратки и проверени формули по висша математика за първи курс',
    sheets: 'Теми',
    search: 'Търси формула…',
    searchLabel: 'Търсене във всички теми',
    noResults: 'Няма резултати',
    print: 'Печат / PDF',
    theme: 'Смяна на темата',
    contents: 'Съдържание',
    verified: 'проверено числено',
    verifiedTitle: 'Формулата се проверява автоматично с числени тестове при всяка промяна',
    figure: 'Фиг.',
    formulas: 'формули',
    open: 'Отвори',
    footer: 'Формулите са проверени с автоматични числени тестове. Отворен код под лиценз MIT.',
    other: 'English',
    copy: 'Копирай LaTeX',
    copied: 'Копирано',
    back: 'Всички теми',
  },
  en: {
    siteTitle: 'Uni Math Sheets',
    tagline: 'Short, verified higher-math formulas for first-year university courses',
    sheets: 'Sheets',
    search: 'Search formulas…',
    searchLabel: 'Search all sheets',
    noResults: 'No results',
    print: 'Print / PDF',
    theme: 'Toggle theme',
    contents: 'Contents',
    verified: 'numerically verified',
    verifiedTitle: 'This formula is checked automatically by numeric tests on every change',
    figure: 'Fig.',
    formulas: 'formulas',
    open: 'Open',
    footer: 'Formulas are checked by automated numeric tests. Open source under the MIT license.',
    other: 'Български',
    copy: 'Copy LaTeX',
    copied: 'Copied',
    back: 'All sheets',
  },
} as const satisfies Record<Lang, Record<string, string>>;

/** Joins a path to the site's base URL (works for "/" and "/repo/"). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}
