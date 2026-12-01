import type { Sheet } from '../lib/types';
import { cramer, cross, det, dot, flat, inverse, mul, rank, sarrus, transpose } from '../lib/matrix';

const t = String.raw;

const A = [
  [1, 2],
  [3, 4],
];
const B = [
  [0, 1],
  [1, 0],
];
const D3 = [
  [2, 1, 3],
  [0, -1, 4],
  [1, 2, 0],
];

export const linearAlgebra: Sheet = {
  slug: 'linear-algebra',
  hue: 300,
  title: { bg: 'Линейна алгебра', en: 'Linear algebra' },
  summary: {
    bg: 'Матрици, детерминанти, обратна матрица, системи линейни уравнения, вектори и собствени стойности.',
    en: 'Matrices, determinants, the inverse matrix, linear systems, vectors and eigenvalues.',
  },
  sections: [
    {
      id: 'matrices',
      title: { bg: 'Матрици', en: 'Matrices' },
      items: [
        {
          id: 'product',
          name: { bg: 'Произведение', en: 'Product' },
          tex: t`(AB)_{ij}=\sum_{k=1}^{n}a_{ik}\,b_{kj},\qquad A_{m\times n}\,B_{n\times p}=C_{m\times p}`,
          note: {
            bg: 'Ред по стълб. Броят на стълбовете на A трябва да е равен на броя на редовете на B.',
            en: 'Row times column. The number of columns of A must equal the number of rows of B.',
          },
        },
        {
          id: 'product-ex',
          name: { bg: 'Пример (AB ≠ BA)', en: 'Example (AB ≠ BA)' },
          tex: t`\begin{pmatrix}1&2\\3&4\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}2&1\\4&3\end{pmatrix},\qquad \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\1&2\end{pmatrix}`,
          check: { kind: 'exact', actual: () => [...flat(mul(A, B)), ...flat(mul(B, A))], expected: [2, 1, 4, 3, 3, 4, 1, 2] },
        },
        {
          id: 'transpose',
          name: { bg: 'Транспониране', en: 'Transpose' },
          tex: t`(A^{T})_{ij}=a_{ji},\qquad (AB)^{T}=B^{T}A^{T}`,
          check: { kind: 'exact', actual: () => flat(transpose(mul(A, D3.slice(0, 2)))), expected: flat(mul(transpose(D3.slice(0, 2)), transpose(A))) },
        },
        {
          id: 'inverse-prod',
          name: { bg: 'Обратна на произведение', en: 'Inverse of a product' },
          tex: t`(AB)^{-1}=B^{-1}A^{-1},\qquad A\,A^{-1}=A^{-1}A=\Id`,
          check: {
            kind: 'exact',
            actual: () => flat(inverse(mul(A, B))),
            expected: flat(mul(inverse(B), inverse(A))),
          },
        },
      ],
    },
    {
      id: 'determinants',
      title: { bg: 'Детерминанти', en: 'Determinants' },
      items: [
        {
          id: 'det2',
          name: { bg: 'Втори ред', en: 'Order 2' },
          tex: t`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`,
          check: { kind: 'exact', actual: () => det(A), expected: -2 },
        },
        {
          id: 'sarrus',
          name: { bg: 'Трети ред (правило на Сарус)', en: 'Order 3 (rule of Sarrus)' },
          tex: t`\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}`,
          check: { kind: 'exact', actual: () => sarrus(D3), expected: det(D3) },
        },
        {
          id: 'laplace',
          name: { bg: 'Развитие по ред (Лаплас)', en: 'Cofactor (Laplace) expansion' },
          tex: t`\det A=\sum_{j=1}^{n}(-1)^{i+j}\,a_{ij}\,M_{ij}`,
        },
        {
          id: 'det-ex',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\begin{vmatrix}2&1&3\\0&-1&4\\1&2&0\end{vmatrix}=2\begin{vmatrix}-1&4\\2&0\end{vmatrix}-1\begin{vmatrix}0&4\\1&0\end{vmatrix}+3\begin{vmatrix}0&-1\\1&2\end{vmatrix}=-16+4+3=-9`,
          check: { kind: 'exact', actual: () => [det(D3), 2 * det([[-1, 4], [2, 0]]), -det([[0, 4], [1, 0]]), 3 * det([[0, -1], [1, 2]])], expected: [-9, -16, 4, 3] },
        },
        {
          id: 'det-props',
          name: { bg: 'Свойства', en: 'Properties' },
          tex: t`\det(AB)=\det A\cdot\det B,\qquad \det A^{T}=\det A,\qquad \det(\lambda A)=\lambda^{n}\det A`,
          check: { kind: 'exact', actual: () => [det(mul(D3, transpose(D3))), det(D3.map((r) => r.map((v) => 2 * v)))], expected: [81, -72] },
        },
        {
          id: 'det-rows',
          name: { bg: 'Действия с редове', en: 'Row operations' },
          tex: t`R_{i}\leftrightarrow R_{j}:\ \det\to-\det,\qquad R_{i}\to R_{i}+\lambda R_{j}:\ \det\to\det`,
          note: {
            bg: 'Размяна на два реда сменя знака; прибавяне на кратно на друг ред не променя детерминантата.',
            en: 'Swapping two rows flips the sign; adding a multiple of another row leaves it unchanged.',
          },
          check: { kind: 'exact', actual: () => [det([D3[1], D3[0], D3[2]]), det([D3[0], D3[1].map((v, j) => v + 5 * D3[2][j]), D3[2]])], expected: [9, -9] },
        },
      ],
    },
    {
      id: 'inverse',
      title: { bg: 'Обратна матрица и системи', en: 'Inverse matrix and linear systems' },
      items: [
        {
          id: 'inverse-adj',
          name: { bg: 'Обратна матрица', en: 'Inverse matrix' },
          tex: t`A^{-1}=\frac{1}{\det A}\,\operatorname{adj}A,\qquad (\operatorname{adj}A)_{ij}=(-1)^{i+j}M_{ji},\qquad \det A\neq 0`,
          check: {
            kind: 'exact',
            actual: () => flat(mul(D3, inverse(D3))),
            expected: [1, 0, 0, 0, 1, 0, 0, 0, 1],
          },
        },
        {
          id: 'inverse-2',
          name: { bg: '2 × 2', en: '2 × 2' },
          tex: t`\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\qquad \begin{pmatrix}2&1\\5&3\end{pmatrix}^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}`,
          check: { kind: 'exact', actual: () => flat(inverse([[2, 1], [5, 3]])), expected: [3, -1, -5, 2] },
        },
        {
          id: 'cramer',
          name: { bg: 'Формули на Крамер', en: 'Cramer’s rule' },
          tex: t`x_{k}=\frac{\Delta_{k}}{\Delta},\quad \Delta=\det A\neq 0;\qquad \begin{cases}2x+y=5\\x-y=1\end{cases}\Rightarrow\ \Delta=-3,\ x=\frac{-6}{-3}=2,\ y=\frac{-3}{-3}=1`,
          check: {
            kind: 'exact',
            actual: () => [det([[2, 1], [1, -1]]), det([[5, 1], [1, -1]]), det([[2, 5], [1, 1]]), ...cramer([[2, 1], [1, -1]], [5, 1])],
            expected: [-3, -6, -3, 2, 1],
          },
        },
        {
          id: 'kronecker',
          name: { bg: 'Теорема на Кронекер–Капели', en: 'Rouché–Capelli theorem' },
          tex: t`\exists X:\ AX=b\ \Leftrightarrow\ \operatorname{rank}A=\operatorname{rank}(A\,|\,b);\qquad \operatorname{rank}A=n\ \Rightarrow\ \exists!\,X`,
          note: {
            bg: 'Системата е съвместима точно когато ранговете са равни; решението е единствено при ранг, равен на броя на неизвестните n.',
            en: 'The system is consistent exactly when the ranks are equal; the solution is unique when the rank equals the number of unknowns n.',
          },
          check: { kind: 'exact', actual: () => [rank([[1, 2], [2, 4]]), rank([[1, 2, 3], [2, 4, 7]]), rank(D3)], expected: [1, 2, 3] },
        },
        {
          id: 'gauss',
          name: { bg: 'Метод на Гаус', en: 'Gaussian elimination' },
          tex: t`(A\,|\,b)\ \xrightarrow{\ R_i\to R_i-\lambda R_j\ }\ \left(\begin{array}{ccc|c}\ast&\ast&\ast&\ast\\0&\ast&\ast&\ast\\0&0&\ast&\ast\end{array}\right)`,
          note: {
            bg: 'Свеждаме до стъпаловидна форма с елементарни преобразувания по редове, после решаваме отдолу нагоре.',
            en: 'Reduce to row echelon form with elementary row operations, then back-substitute from the bottom up.',
          },
        },
      ],
    },
    {
      id: 'vectors',
      title: { bg: 'Вектори и собствени стойности', en: 'Vectors and eigenvalues' },
      items: [
        {
          id: 'dot',
          name: { bg: 'Скаларно произведение', en: 'Dot product' },
          tex: t`\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi=a_{1}b_{1}+a_{2}b_{2}+a_{3}b_{3}`,
          check: { kind: 'exact', actual: () => dot([1, 2, 2], [2, -1, 2]), expected: 4 },
        },
        {
          id: 'cross',
          name: { bg: 'Векторно произведение', en: 'Cross product' },
          tex: t`\vec a\times\vec b=\begin{vmatrix}\vec i&\vec j&\vec k\\a_{1}&a_{2}&a_{3}\\b_{1}&b_{2}&b_{3}\end{vmatrix},\qquad |\vec a\times\vec b|=S`,
          note: {
            bg: 'Дължината му е лицето на успоредника, построен върху двата вектора; посоката е по правилото на дясната ръка.',
            en: 'Its length is the area of the parallelogram spanned by the two vectors; its direction follows the right-hand rule.',
          },
          check: { kind: 'exact', actual: () => cross([3, 1, 0], [1, 2, 0]), expected: [0, 0, 5] },
        },
        {
          id: 'mixed',
          name: { bg: 'Смесено произведение', en: 'Scalar triple product' },
          tex: t`(\vec a,\vec b,\vec c)=(\vec a\times\vec b)\cdot\vec c=\begin{vmatrix}a_{1}&a_{2}&a_{3}\\b_{1}&b_{2}&b_{3}\\c_{1}&c_{2}&c_{3}\end{vmatrix}=\pm V`,
          check: { kind: 'exact', actual: () => dot(cross(D3[0], D3[1]), D3[2]), expected: det(D3) },
        },
        {
          id: 'eigen',
          name: { bg: 'Собствени стойности', en: 'Eigenvalues' },
          tex: t`A\vec v=\lambda\vec v,\ \vec v\neq\vec 0\ \Leftrightarrow\ \det(A-\lambda\Id)=0`,
        },
        {
          id: 'eigen-ex',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\begin{vmatrix}2-\lambda&1\\1&2-\lambda\end{vmatrix}=\lambda^{2}-4\lambda+3=0\ \Rightarrow\ \lambda_{1}=1,\ \lambda_{2}=3`,
          check: {
            kind: 'exact',
            actual: () => [1, 3].map((l) => det([[2 - l, 1], [1, 2 - l]])).concat(flat(mul([[2, 1], [1, 2]], [[1], [1]]))),
            expected: [0, 0, 3, 3],
          },
        },
        {
          id: 'trace',
          name: { bg: 'Следа и детерминанта', en: 'Trace and determinant' },
          tex: t`\lambda_{1}+\dots+\lambda_{n}=\operatorname{tr}A,\qquad \lambda_{1}\cdots\lambda_{n}=\det A`,
          check: { kind: 'exact', actual: () => [1 + 3, 1 * 3], expected: [2 + 2, det([[2, 1], [1, 2]])] },
        },
      ],
      graph: {
        caption: {
          bg: 'Успоредникът върху a = (3; 1) и b = (1; 2) има лице |3·2 − 1·1| = 5 = |det|.',
          en: 'The parallelogram spanned by a = (3; 1) and b = (1; 2) has area |3·2 − 1·1| = 5 = |det|.',
        },
        x: [-1, 5],
        y: [-1, 4],
        polygons: [
          {
            pts: [
              [0, 0],
              [3, 1],
              [4, 3],
              [1, 2],
            ],
            label: 'S = 5',
          },
        ],
        vectors: [
          { x: 3, y: 1, label: 'a', color: 1 },
          { x: 1, y: 2, label: 'b', color: 3 },
        ],
      },
    },
  ],
};
