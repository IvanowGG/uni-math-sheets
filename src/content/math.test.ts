import { describe, expect, it } from 'vitest';
import { SHEETS } from './index';
import type { Check } from '../lib/types';
import { renderInline, renderTex } from '../lib/tex';

/** Central difference, good to ~1e-8 for smooth functions. */
const deriv = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

/** Composite Simpson's rule. */
function simpson(f: (x: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

const close = (actual: number, expected: number, tol = 1e-5) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(tol * Math.max(1, Math.abs(expected)));

function runCheck(c: Check): void {
  switch (c.kind) {
    case 'limit': {
      // Approach the point along a sequence and require convergence to `value`.
      const seq =
        c.at === 'inf' ? [1e6, 1e7] : c.at === '-inf' ? [-1e6, -1e7] : [1e-4, 1e-5].map((h) => (c.at as number) + (c.side === '-' ? -h : h));
      const sides = c.at !== 'inf' && c.at !== '-inf' && !c.side ? [1, -1] : [1];
      for (const s of sides) {
        for (const x of seq) {
          const xx = typeof c.at === 'number' ? c.at + (x - c.at) * s : x;
          close(c.f(xx), c.value, 1e-3);
        }
      }
      break;
    }
    case 'derivative':
      for (const x of c.points) close(deriv(c.f, x), c.df(x), 1e-6);
      break;
    case 'antiderivative':
      for (const x of c.points) close(deriv(c.F, x), c.f(x), 1e-6);
      break;
    case 'definite':
      close(simpson(c.f, c.a, c.b), c.value, 1e-8);
      break;
    case 'identity':
      for (const x of c.points) close(c.lhs(x), c.rhs(x), 1e-9);
      break;
    case 'exact': {
      const a = [c.actual()].flat();
      const e = [c.expected].flat();
      expect(a).toHaveLength(e.length);
      a.forEach((v, i) => close(v, e[i], 1e-9));
      break;
    }
  }
}

describe.each(SHEETS.map((s) => [s.slug, s] as const))('%s', (_slug, sheet) => {
  const items = sheet.sections.flatMap((s) => s.items);

  it.each(items.filter((i) => i.check).map((i) => [i.id, i] as const))('formula %s is numerically correct', (_id, item) => {
    runCheck(item.check!);
  });

  it('renders every formula and note with KaTeX in both languages', () => {
    for (const lang of ['bg', 'en'] as const) {
      for (const item of items) {
        expect(() => renderTex(item.tex, lang)).not.toThrow();
        if (item.note) expect(() => renderInline(item.note![lang], lang)).not.toThrow();
      }
    }
  });

  it('has complete translations and unique ids', () => {
    const ids = new Set<string>();
    for (const sec of sheet.sections) {
      expect(sec.title.bg && sec.title.en).toBeTruthy();
      expect(sec.title.bg).toMatch(/[Ѐ-ӿ]/);
      for (const item of sec.items) {
        expect(ids.has(item.id), `duplicate id ${item.id}`).toBe(false);
        ids.add(item.id);
        for (const txt of [item.name, item.note].filter(Boolean)) {
          expect(txt!.bg.length).toBeGreaterThan(0);
          expect(txt!.en, `Cyrillic in English text of ${item.id}`).not.toMatch(/[Ѐ-ӿ]/);
        }
      }
    }
  });

  it('keeps formulas language-neutral (no words, no decimal points)', () => {
    for (const item of items) {
      expect(item.tex, item.id).not.toMatch(/\\text\{[^}]*[A-Za-zЀ-ӿ]{2,}/);
      expect(item.tex, item.id).not.toMatch(/\d\.\d/);
      expect(item.tex, item.id).not.toMatch(/[Ѐ-ӿ]/);
    }
  });
});

describe('the checks themselves catch wrong formulas', () => {
  it('rejects a wrong derivative, integral, limit and identity', () => {
    expect(() => runCheck({ kind: 'derivative', f: Math.sin, df: (x) => -Math.cos(x), points: [0.5] })).toThrow();
    expect(() => runCheck({ kind: 'antiderivative', f: Math.log, F: (x) => x * Math.log(x), points: [2] })).toThrow();
    expect(() => runCheck({ kind: 'limit', f: (x) => (1 - Math.cos(x)) / x ** 2, at: 0, value: 1 })).toThrow();
    expect(() => runCheck({ kind: 'definite', f: Math.sin, a: 0, b: Math.PI, value: 1 })).toThrow();
    expect(() => runCheck({ kind: 'identity', lhs: Math.cos, rhs: Math.sin, points: [1] })).toThrow();
    expect(() => runCheck({ kind: 'exact', actual: () => [1, 2], expected: [1, 3] })).toThrow();
  });

  it('detects a one-sided limit that differs from the other side', () => {
    expect(() => runCheck({ kind: 'limit', f: (x) => Math.sign(x), at: 0, value: 1 })).toThrow();
    expect(() => runCheck({ kind: 'limit', f: (x) => Math.sign(x), at: 0, side: '+', value: 1 })).not.toThrow();
  });
});
