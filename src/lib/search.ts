import type { Lang, Sheet } from './types';
import { texToSearchText } from './tex';
import type { Entry } from './find';

export type { Entry };
export { normalize, search } from './find';

export function buildIndex(sheets: readonly Sheet[], lang: Lang): Entry[] {
  return sheets.flatMap((sheet) =>
    sheet.sections.flatMap((section) =>
      section.items.map((item) => ({
        href: `${sheet.slug}/#${item.id}`,
        sheet: sheet.title[lang],
        section: section.title[lang],
        name: item.name[lang],
        text: [item.name[lang], section.title[lang], sheet.title[lang], item.note?.[lang] ?? '', texToSearchText(item.tex)]
          .join(' ')
          .replace(/\\[()]/g, ' '),
      })),
    ),
  );
}
