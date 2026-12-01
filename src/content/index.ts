import type { Sheet, SheetSlug } from '../lib/types';
import { limits } from './limits';
import { derivatives } from './derivatives';
import { integrals } from './integrals';
import { linearAlgebra } from './linear-algebra';

/** Sheets in course order. */
export const SHEETS: readonly Sheet[] = [limits, derivatives, integrals, linearAlgebra];

export function getSheet(slug: SheetSlug): Sheet {
  const s = SHEETS.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown sheet ${slug}`);
  return s;
}
