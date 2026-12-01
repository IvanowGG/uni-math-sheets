/** Client-side search (no imports, so the browser bundle stays tiny). */
export interface Entry {
  /** Link relative to the language root, e.g. "limits/#sinx-x". */
  href: string;
  sheet: string;
  section: string;
  name: string;
  text: string;
}

/** Lower-case and strip accents so "lopital" finds "L’Hôpital". */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '');
}

/**
 * Every query word must appear; names score higher than formula text, and
 * word starts higher than inner matches.
 */
export function search(index: Entry[], query: string, limit = 12): Entry[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const scored: { e: Entry; score: number }[] = [];
  for (const e of index) {
    const name = normalize(e.name);
    const text = normalize(e.text);
    let score = 0;
    let all = true;
    for (const w of words) {
      if (name.startsWith(w) || name.includes(` ${w}`)) score += 6;
      else if (name.includes(w)) score += 4;
      else if (new RegExp(`(^|\\s)${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text)) score += 2;
      else if (text.includes(w)) score += 1;
      else {
        all = false;
        break;
      }
    }
    if (all) scored.push({ e, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.e);
}
