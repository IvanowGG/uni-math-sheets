import { describe, expect, it } from 'vitest';
import { areaPath, functionPath, scale, ticks, W, H } from './plot';
import { buildIndex, normalize, search } from './search';
import { MACROS, renderInline, renderTex, texToSearchText } from './tex';
import { cramer, det, inverse, mul, rank, sarrus } from './matrix';
import { SHEETS } from '../content';

describe('plot', () => {
  const spec = { x: [-2, 2] as [number, number], y: [-1, 3] as [number, number] };

  it('maps the corners of the range to the padded canvas', () => {
    const { sx, sy } = scale(spec);
    expect(sx(-2)).toBe(22);
    expect(sx(2)).toBe(W - 22);
    expect(sy(-1)).toBe(H - 22);
    expect(sy(3)).toBe(22);
  });

  it('draws one continuous path for a smooth function', () => {
    const d = functionPath((x) => x * x, -1, 1, spec, 50);
    expect(d.match(/M/g)).toHaveLength(1);
    expect(d.split('L')).toHaveLength(51);
  });

  it('lifts the pen at a pole instead of joining the branches', () => {
    const d = functionPath((x) => 1 / x, -2, 2, spec, 101);
    expect(d.match(/M/g)!.length).toBeGreaterThanOrEqual(2);
    expect(functionPath(() => NaN, -2, 2, spec)).toBe('');
  });

  it('builds a closed area path and integer ticks', () => {
    expect(areaPath((x) => x, () => 0, 0, 1, spec, 4)).toMatch(/^M.*Z$/);
    expect(ticks(-10, 10)).toEqual([-10, -5, 5, 10]);
    expect(ticks(-2, 3)).toEqual([-2, -1, 1, 2, 3]);
  });
});

describe('tex', () => {
  it('uses Bulgarian and English notation', () => {
    expect(renderTex(String.raw`\tg x`, 'bg')).toContain('tg');
    expect(renderTex(String.raw`\tg x`, 'en')).toContain('tan');
    expect(MACROS.bg['\\Id']).toBe('E');
    expect(MACROS.en['\\Id']).toBe('I');
  });

  it('renders inline math in text and escapes HTML', () => {
    const html = renderInline(String.raw`a < b and \(x^{2}\) here`, 'en');
    expect(html).toContain('a &lt; b and ');
    expect(html).toContain('class="katex"');
  });

  it('throws on broken TeX so the build fails loudly', () => {
    expect(() => renderTex(String.raw`\frac{1}{`, 'en')).toThrow();
  });

  it('turns TeX into searchable words', () => {
    expect(texToSearchText(String.raw`\lim_{x\to 0}\frac{\sin x}{x}=1`)).toBe('lim x to 0 frac sin x x =1');
  });
});

describe('search', () => {
  const en = buildIndex(SHEETS, 'en');
  const bg = buildIndex(SHEETS, 'bg');

  it('indexes every formula in both languages', () => {
    const total = SHEETS.reduce((n, s) => n + s.sections.reduce((m, x) => m + x.items.length, 0), 0);
    expect(en).toHaveLength(total);
    expect(bg).toHaveLength(total);
    expect(en[0].href).toBe('limits/#sinx-x');
  });

  it('finds formulas by name, accent-insensitively', () => {
    expect(search(en, 'lhopital')[0].name).toBe('L’Hôpital’s rule');
    expect(search(en, 'sarrus')[0].href).toBe('linear-algebra/#sarrus');
    expect(search(bg, 'лопитал')[0].name).toBe('Правило на Лопитал');
    expect(search(bg, 'крамер')[0].href).toBe('linear-algebra/#cramer');
  });

  it('requires every word and ranks names above formula text', () => {
    expect(search(en, 'parts example').every((e) => /part/i.test(e.text))).toBe(true);
    expect(search(en, 'zzzz')).toEqual([]);
    expect(search(en, '   ')).toEqual([]);
    expect(search(en, 'arcsin', 3)).toHaveLength(3);
    expect(normalize('L’Hôpital')).toBe('lhopital');
  });
});

describe('matrix helpers', () => {
  it('agree with each other', () => {
    const a = [
      [4, -2, 1],
      [3, 6, -4],
      [2, 1, 8],
    ];
    expect(det(a)).toBeCloseTo(sarrus(a));
    const id = mul(a, inverse(a)).flat();
    [1, 0, 0, 0, 1, 0, 0, 0, 1].forEach((v, i) => expect(id[i]).toBeCloseTo(v));
    const x = cramer(a, [12, -25, 32]);
    expect(mul(a, x.map((v) => [v])).flat().map((v) => Math.round(v))).toEqual([12, -25, 32]);
    expect(rank([[0, 0], [0, 0]])).toBe(0);
    expect(() => inverse([[1, 2], [2, 4]])).toThrow('Singular');
  });
});
