export type Lang = 'bg' | 'en';
export const LANGS: readonly Lang[] = ['bg', 'en'];

/** A text in both languages. */
export interface T {
  bg: string;
  en: string;
}

type Fn = (x: number) => number;

/**
 * Numeric checks that the test suite runs for every formula that has one.
 * They are what makes "the math is correct" a tested claim, not a promise.
 */
export type Check =
  | { kind: 'limit'; f: Fn; at: number | 'inf' | '-inf'; side?: '+' | '-'; value: number }
  | { kind: 'derivative'; f: Fn; df: Fn; points: number[] }
  | { kind: 'antiderivative'; f: Fn; F: Fn; points: number[] }
  | { kind: 'definite'; f: Fn; a: number; b: number; value: number }
  | { kind: 'identity'; lhs: Fn; rhs: Fn; points: number[] }
  | { kind: 'exact'; actual: () => number | number[]; expected: number | number[] };

export interface Item {
  id: string;
  name: T;
  /** KaTeX source. Language-neutral; \tg, \cotg, \arctg, \arccotg and \Id are per-language macros. */
  tex: string;
  note?: T;
  check?: Check;
}

export interface Curve {
  f: Fn;
  color?: 1 | 2 | 3 | 4;
  label?: string;
  /** Domain restriction (otherwise the whole x range). */
  from?: number;
  to?: number;
}

export interface GraphSpec {
  caption: T;
  x: [number, number];
  y: [number, number];
  curves?: Curve[];
  /** Vertical and horizontal/oblique asymptotes, drawn dashed. */
  vlines?: number[];
  lines?: { k: number; b: number; label?: string }[];
  /** Shaded region between two curves on [a, b] (g defaults to 0). */
  shade?: { f: Fn; g?: Fn; a: number; b: number };
  points?: { x: number; y: number; label?: string; hollow?: boolean }[];
  /** Arrows from the origin (vectors) and filled polygons (e.g. a parallelogram). */
  vectors?: { x: number; y: number; label: string; color?: 1 | 2 | 3 | 4 }[];
  polygons?: { pts: [number, number][]; label?: string }[];
}

export interface Section {
  id: string;
  title: T;
  intro?: T;
  items: Item[];
  graph?: GraphSpec;
}

export type SheetSlug = 'limits' | 'derivatives' | 'integrals' | 'linear-algebra';

export interface Sheet {
  slug: SheetSlug;
  title: T;
  summary: T;
  /** Accent hue for this sheet (oklch hue angle). */
  hue: number;
  sections: Section[];
}
