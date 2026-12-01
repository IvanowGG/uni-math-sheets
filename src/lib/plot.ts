import type { GraphSpec } from './types';

export const W = 360;
export const H = 240;
const PAD = 22;

export interface Scale {
  sx: (x: number) => number;
  sy: (y: number) => number;
}

export function scale(spec: Pick<GraphSpec, 'x' | 'y'>): Scale {
  const [x0, x1] = spec.x;
  const [y0, y1] = spec.y;
  return {
    sx: (x) => PAD + ((x - x0) / (x1 - x0)) * (W - 2 * PAD),
    sy: (y) => H - PAD - ((y - y0) / (y1 - y0)) * (H - 2 * PAD),
  };
}

const r = (n: number) => Math.round(n * 10) / 10;

/**
 * Samples f on [a, b] and returns an SVG path. The path is broken where the
 * function is undefined or jumps off-screen (e.g. at a vertical asymptote),
 * so no false vertical line is drawn through a pole.
 */
export function functionPath(
  f: (x: number) => number,
  a: number,
  b: number,
  spec: Pick<GraphSpec, 'x' | 'y'>,
  samples = 400,
): string {
  const { sx, sy } = scale(spec);
  const [ymin, ymax] = spec.y;
  const margin = (ymax - ymin) * 0.5;
  let d = '';
  let pen = false;
  let prevY: number | null = null;
  for (let i = 0; i <= samples; i++) {
    const x = a + ((b - a) * i) / samples;
    const y = f(x);
    const ok = Number.isFinite(y) && y > ymin - margin && y < ymax + margin;
    // A huge jump between neighbours means a pole: lift the pen.
    const jump = prevY !== null && ok && Math.abs(y - prevY) > (ymax - ymin) * 0.9;
    if (!ok || jump) {
      pen = false;
      prevY = ok ? y : null;
      if (!ok) continue;
    }
    d += `${pen ? 'L' : 'M'}${r(sx(x))},${r(sy(y))}`;
    pen = true;
    prevY = y;
  }
  return d;
}

/** Closed path for the region between f and g on [a, b]. */
export function areaPath(f: (x: number) => number, g: (x: number) => number, a: number, b: number, spec: Pick<GraphSpec, 'x' | 'y'>, samples = 120): string {
  const { sx, sy } = scale(spec);
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = a + ((b - a) * i) / samples;
    top.push(`${r(sx(x))},${r(sy(f(x)))}`);
    bottom.unshift(`${r(sx(x))},${r(sy(g(x)))}`);
  }
  return `M${top.join('L')}L${bottom.join('L')}Z`;
}

/** Integer tick positions inside the range (skipping 0, which is the axis). */
export function ticks(lo: number, hi: number, maxTicks = 8): number[] {
  const span = hi - lo;
  const step = [1, 2, 5, 10].find((s) => span / s <= maxTicks) ?? 10;
  const out: number[] = [];
  for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) if (t !== 0) out.push(t);
  return out;
}
