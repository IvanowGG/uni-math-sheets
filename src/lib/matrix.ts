/** Tiny dense-matrix helpers used to verify the linear algebra sheet. */
export type Matrix = number[][];

export function mul(a: Matrix, b: Matrix): Matrix {
  return a.map((row) => b[0].map((_, j) => row.reduce((s, v, k) => s + v * b[k][j], 0)));
}

export function transpose(a: Matrix): Matrix {
  return a[0].map((_, j) => a.map((row) => row[j]));
}

export function minor(a: Matrix, i: number, j: number): Matrix {
  return a.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j));
}

/** Determinant by Laplace expansion along the first row. */
export function det(a: Matrix): number {
  if (a.length === 1) return a[0][0];
  if (a.length === 2) return a[0][0] * a[1][1] - a[0][1] * a[1][0];
  return a[0].reduce((s, v, j) => s + (j % 2 ? -1 : 1) * v * det(minor(a, 0, j)), 0);
}

/** Sarrus' rule for 3x3 matrices (independent check of `det`). */
export function sarrus(a: Matrix): number {
  return (
    a[0][0] * a[1][1] * a[2][2] +
    a[0][1] * a[1][2] * a[2][0] +
    a[0][2] * a[1][0] * a[2][1] -
    a[0][2] * a[1][1] * a[2][0] -
    a[0][0] * a[1][2] * a[2][1] -
    a[0][1] * a[1][0] * a[2][2]
  );
}

/** Inverse via the adjugate: A^{-1} = adj(A) / det(A). */
export function inverse(a: Matrix): Matrix {
  const d = det(a);
  if (Math.abs(d) < 1e-12) throw new Error('Singular matrix');
  if (a.length === 2) return [[a[1][1] / d, -a[0][1] / d], [-a[1][0] / d, a[0][0] / d]];
  // adj(A)_{ij} = (-1)^{i+j} M_{ji}
  return a.map((_, i) => a.map((__, j) => (((i + j) % 2 ? -1 : 1) * det(minor(a, j, i))) / d));
}

/** Cramer's rule. */
export function cramer(a: Matrix, b: number[]): number[] {
  const d = det(a);
  return a.map((_, k) => det(a.map((row, i) => row.map((v, j) => (j === k ? b[i] : v)))) / d);
}

/** Rank by Gaussian elimination with partial pivoting. */
export function rank(m: Matrix): number {
  const a = m.map((r) => r.slice());
  let rk = 0;
  for (let c = 0; c < a[0].length && rk < a.length; c++) {
    let p = rk;
    for (let i = rk + 1; i < a.length; i++) if (Math.abs(a[i][c]) > Math.abs(a[p][c])) p = i;
    if (Math.abs(a[p][c]) < 1e-10) continue;
    [a[rk], a[p]] = [a[p], a[rk]];
    for (let i = rk + 1; i < a.length; i++) {
      const f = a[i][c] / a[rk][c];
      for (let j = c; j < a[0].length; j++) a[i][j] -= f * a[rk][j];
    }
    rk++;
  }
  return rk;
}

export const dot = (u: number[], v: number[]) => u.reduce((s, x, i) => s + x * v[i], 0);

export function cross(u: number[], v: number[]): number[] {
  return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
}

export const flat = (m: Matrix) => m.flat();
