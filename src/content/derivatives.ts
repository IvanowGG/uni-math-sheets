import type { Sheet } from '../lib/types';

const t = String.raw;
const pts = [0.3, 0.7, 1.4, 2.2];
const unit = [-0.6, -0.2, 0.3, 0.8];

export const derivatives: Sheet = {
  slug: 'derivatives',
  hue: 150,
  title: { bg: 'Производни', en: 'Derivatives' },
  summary: {
    bg: 'Таблица на производните, правила, допирателна, екстремуми, изпъкналост и редове на Тейлър.',
    en: 'Table of derivatives, rules, tangent lines, extrema, convexity and Taylor series.',
  },
  sections: [
    {
      id: 'table',
      title: { bg: 'Таблица на основните производни', en: 'Table of basic derivatives' },
      items: [
        { id: 'const', name: { bg: 'Константа', en: 'Constant' }, tex: t`(c)'=0` },
        {
          id: 'power',
          name: { bg: 'Степенна', en: 'Power' },
          tex: t`(x^{n})'=n\,x^{n-1}`,
          check: { kind: 'derivative', f: (x) => x ** 3.5, df: (x) => 3.5 * x ** 2.5, points: pts },
        },
        {
          id: 'sqrt',
          name: { bg: 'Корен', en: 'Square root' },
          tex: t`(\sqrt{x})'=\frac{1}{2\sqrt{x}}`,
          check: { kind: 'derivative', f: Math.sqrt, df: (x) => 1 / (2 * Math.sqrt(x)), points: pts },
        },
        {
          id: 'exp',
          name: { bg: 'Експонента', en: 'Exponential' },
          tex: t`(e^{x})'=e^{x},\qquad (a^{x})'=a^{x}\ln a`,
          check: { kind: 'derivative', f: (x) => 3 ** x, df: (x) => 3 ** x * Math.log(3), points: pts },
        },
        {
          id: 'ln',
          name: { bg: 'Логаритъм', en: 'Logarithm' },
          tex: t`(\ln x)'=\frac{1}{x},\qquad (\log_{a}x)'=\frac{1}{x\ln a}`,
          check: { kind: 'derivative', f: Math.log10, df: (x) => 1 / (x * Math.LN10), points: pts },
        },
        {
          id: 'sin',
          name: { bg: 'Синус', en: 'Sine' },
          tex: t`(\sin x)'=\cos x`,
          check: { kind: 'derivative', f: Math.sin, df: Math.cos, points: pts },
        },
        {
          id: 'cos',
          name: { bg: 'Косинус', en: 'Cosine' },
          tex: t`(\cos x)'=-\sin x`,
          check: { kind: 'derivative', f: Math.cos, df: (x) => -Math.sin(x), points: pts },
        },
        {
          id: 'tan',
          name: { bg: 'Тангенс', en: 'Tangent' },
          tex: t`(\tg x)'=\frac{1}{\cos^{2}x}`,
          check: { kind: 'derivative', f: Math.tan, df: (x) => 1 / Math.cos(x) ** 2, points: [0.2, 0.7, 1.2, 2.2] },
        },
        {
          id: 'cot',
          name: { bg: 'Котангенс', en: 'Cotangent' },
          tex: t`(\cotg x)'=-\frac{1}{\sin^{2}x}`,
          check: { kind: 'derivative', f: (x) => 1 / Math.tan(x), df: (x) => -1 / Math.sin(x) ** 2, points: pts },
        },
        {
          id: 'arcsin',
          name: { bg: 'Аркуссинус', en: 'Arcsine' },
          tex: t`(\arcsin x)'=\frac{1}{\sqrt{1-x^{2}}},\qquad (\arccos x)'=-\frac{1}{\sqrt{1-x^{2}}}`,
          check: { kind: 'derivative', f: Math.acos, df: (x) => -1 / Math.sqrt(1 - x * x), points: unit },
        },
        {
          id: 'arctan',
          name: { bg: 'Аркустангенс', en: 'Arctangent' },
          tex: t`(\arctg x)'=\frac{1}{1+x^{2}},\qquad (\arccotg x)'=-\frac{1}{1+x^{2}}`,
          check: { kind: 'derivative', f: (x) => Math.PI / 2 - Math.atan(x), df: (x) => -1 / (1 + x * x), points: unit },
        },
        {
          id: 'hyper',
          name: { bg: 'Хиперболични', en: 'Hyperbolic' },
          tex: t`(\sinh x)'=\cosh x,\qquad (\cosh x)'=\sinh x`,
          check: { kind: 'derivative', f: Math.cosh, df: Math.sinh, points: unit },
        },
      ],
    },
    {
      id: 'rules',
      title: { bg: 'Правила за диференциране', en: 'Differentiation rules' },
      items: [
        { id: 'sum', name: { bg: 'Сума и константа', en: 'Sum and constant' }, tex: t`(u\pm v)'=u'\pm v',\qquad (c\,u)'=c\,u'` },
        {
          id: 'product',
          name: { bg: 'Произведение', en: 'Product' },
          tex: t`(u\,v)'=u'v+u\,v'`,
          check: { kind: 'derivative', f: (x) => x * x * Math.sin(x), df: (x) => 2 * x * Math.sin(x) + x * x * Math.cos(x), points: pts },
        },
        {
          id: 'quotient',
          name: { bg: 'Частно', en: 'Quotient' },
          tex: t`\left(\frac{u}{v}\right)'=\frac{u'v-u\,v'}{v^{2}}`,
          check: {
            kind: 'derivative',
            f: (x) => Math.exp(x) / (1 + x * x),
            df: (x) => (Math.exp(x) * (1 + x * x) - Math.exp(x) * 2 * x) / (1 + x * x) ** 2,
            points: pts,
          },
        },
        {
          id: 'chain',
          name: { bg: 'Сложна функция', en: 'Chain rule' },
          tex: t`\bigl(f(g(x))\bigr)'=f'\bigl(g(x)\bigr)\cdot g'(x),\qquad (\sin x^{2})'=2x\cos x^{2}`,
          check: { kind: 'derivative', f: (x) => Math.sin(x * x), df: (x) => 2 * x * Math.cos(x * x), points: pts },
        },
        {
          id: 'inverse',
          name: { bg: 'Обратна функция', en: 'Inverse function' },
          tex: t`\bigl(f^{-1}\bigr)'(y)=\frac{1}{f'(x)},\qquad y=f(x),\ f'(x)\neq 0`,
        },
        {
          id: 'logdiff',
          name: { bg: 'Логаритмично диференциране', en: 'Logarithmic differentiation' },
          tex: t`(x^{x})'=x^{x}(\ln x+1),\qquad (u^{v})'=u^{v}\left(v'\ln u+\frac{v\,u'}{u}\right)`,
          check: { kind: 'derivative', f: (x) => x ** x, df: (x) => x ** x * (Math.log(x) + 1), points: pts },
        },
        {
          id: 'implicit',
          name: { bg: 'Неявна функция', en: 'Implicit function' },
          tex: t`F(x,y)=0\ \Rightarrow\ y'=-\frac{F'_{x}}{F'_{y}},\qquad x^{2}+y^{2}=1\ \Rightarrow\ y'=-\frac{x}{y}`,
          check: { kind: 'derivative', f: (x) => Math.sqrt(1 - x * x), df: (x) => -x / Math.sqrt(1 - x * x), points: unit },
        },
      ],
    },
    {
      id: 'applications',
      title: { bg: 'Приложения', en: 'Applications' },
      items: [
        {
          id: 'tangent',
          name: { bg: 'Допирателна', en: 'Tangent line' },
          tex: t`y=f(x_{0})+f'(x_{0})\,(x-x_{0})`,
          note: { bg: 'Пример: \\(f(x)=x^{2},\\ x_0=1\\Rightarrow y=2x-1\\).', en: 'Example: \\(f(x)=x^{2},\\ x_0=1\\Rightarrow y=2x-1\\).' },
          check: { kind: 'identity', lhs: (x) => 1 + 2 * (x - 1), rhs: (x) => 2 * x - 1, points: [-1, 0, 2] },
        },
        {
          id: 'monotone',
          name: { bg: 'Монотонност', en: 'Monotonicity' },
          tex: t`f'(x)>0\ \Rightarrow\ f\nearrow,\qquad f'(x)<0\ \Rightarrow\ f\searrow`,
        },
        {
          id: 'extremum',
          name: { bg: 'Локален екстремум', en: 'Local extremum' },
          tex: t`f'(x_{0})=0,\quad f''(x_{0})>0\ \Rightarrow\ \min,\qquad f''(x_{0})<0\ \Rightarrow\ \max`,
          note: {
            bg: 'Необходимо условие (Ферма): f′(x₀) = 0 или f′ не съществува. Пример: \\(x^{3}-3x\\) има максимум при x = −1 и минимум при x = 1.',
            en: 'Necessary condition (Fermat): f′(x₀) = 0 or f′ does not exist. Example: \\(x^{3}-3x\\) has a maximum at x = −1 and a minimum at x = 1.',
          },
          check: { kind: 'exact', actual: () => [3 * 1 - 3, 6 * 1, 6 * -1], expected: [0, 6, -6] },
        },
        {
          id: 'convex',
          name: { bg: 'Изпъкналост и инфлексия', en: 'Convexity and inflection' },
          tex: t`f''(x)>0\ \Rightarrow\ \smile,\qquad f''(x)<0\ \Rightarrow\ \frown`,
          note: {
            bg: 'f″ > 0: изпъкнала надолу; инфлексна точка е там, където f″ сменя знака си (за x³ − 3x това е x = 0).',
            en: 'f″ > 0: convex (curves up); an inflection point is where f″ changes sign (x = 0 for x³ − 3x).',
          },
        },
        {
          id: 'mvt',
          name: { bg: 'Теорема на Лагранж', en: 'Mean value theorem' },
          tex: t`\exists\,\xi\in(a,b):\quad f(b)-f(a)=f'(\xi)\,(b-a)`,
          note: { bg: 'f непрекъсната в [a, b] и диференцируема в (a, b).', en: 'f continuous on [a, b] and differentiable on (a, b).' },
        },
        {
          id: 'differential',
          name: { bg: 'Диференциал', en: 'Differential' },
          tex: t`dy=f'(x)\,dx,\qquad f(x_{0}+\Delta x)\approx f(x_{0})+f'(x_{0})\,\Delta x`,
        },
      ],
      graph: {
        caption: {
          bg: 'f(x) = x³ − 3x: максимум (−1; 2), минимум (1; −2), инфлексна точка (0; 0); допирателната в инфлексната точка е y = −3x.',
          en: 'f(x) = x³ − 3x: maximum (−1; 2), minimum (1; −2), inflection point (0; 0); the tangent there is y = −3x.',
        },
        x: [-3, 3],
        y: [-4, 4],
        curves: [{ f: (x) => x ** 3 - 3 * x, color: 2, label: 'x³ − 3x' }],
        lines: [{ k: -3, b: 0, label: 'y = −3x' }],
        points: [
          { x: -1, y: 2, label: 'max' },
          { x: 1, y: -2, label: 'min' },
          { x: 0, y: 0 },
        ],
      },
    },
    {
      id: 'taylor',
      title: { bg: 'Формула на Тейлър', en: 'Taylor’s formula' },
      items: [
        {
          id: 'taylor-general',
          name: { bg: 'Общ вид', en: 'General form' },
          tex: t`f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^{k}+R_{n}(x),\qquad R_{n}=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}`,
        },
        {
          id: 'mac-exp',
          name: { bg: 'Маклорен: eˣ', en: 'Maclaurin: eˣ' },
          tex: t`e^{x}=1+x+\frac{x^{2}}{2!}+\frac{x^{3}}{3!}+\dots=\sum_{k=0}^{\infty}\frac{x^{k}}{k!}`,
          check: { kind: 'identity', lhs: Math.exp, rhs: (x) => series((k) => x ** k / fact(k)), points: [-1, 0.5, 2] },
        },
        {
          id: 'mac-sin',
          name: { bg: 'Маклорен: sin x', en: 'Maclaurin: sin x' },
          tex: t`\sin x=x-\frac{x^{3}}{3!}+\frac{x^{5}}{5!}-\dots=\sum_{k=0}^{\infty}\frac{(-1)^{k}x^{2k+1}}{(2k+1)!}`,
          check: { kind: 'identity', lhs: Math.sin, rhs: (x) => series((k) => (-1) ** k * x ** (2 * k + 1) / fact(2 * k + 1)), points: [-2, 0.5, 3] },
        },
        {
          id: 'mac-cos',
          name: { bg: 'Маклорен: cos x', en: 'Maclaurin: cos x' },
          tex: t`\cos x=1-\frac{x^{2}}{2!}+\frac{x^{4}}{4!}-\dots=\sum_{k=0}^{\infty}\frac{(-1)^{k}x^{2k}}{(2k)!}`,
          check: { kind: 'identity', lhs: Math.cos, rhs: (x) => series((k) => (-1) ** k * x ** (2 * k) / fact(2 * k)), points: [-2, 0.5, 3] },
        },
        {
          id: 'mac-ln',
          name: { bg: 'Маклорен: ln(1 + x)', en: 'Maclaurin: ln(1 + x)' },
          tex: t`\ln(1+x)=x-\frac{x^{2}}{2}+\frac{x^{3}}{3}-\dots=\sum_{k=1}^{\infty}\frac{(-1)^{k+1}x^{k}}{k},\quad |x|<1`,
          check: { kind: 'identity', lhs: Math.log1p, rhs: (x) => series((k) => (-1) ** (k + 2) * x ** (k + 1) / (k + 1), 400), points: [-0.5, 0.3, 0.6] },
        },
        {
          id: 'mac-binom',
          name: { bg: 'Биномен ред', en: 'Binomial series' },
          tex: t`(1+x)^{\alpha}=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^{2}+\dots,\quad |x|<1`,
          check: { kind: 'identity', lhs: (x) => (1 + x) ** 0.5, rhs: (x) => series((k) => binom(0.5, k) * x ** k, 200), points: [-0.4, 0.2, 0.5] },
        },
      ],
    },
  ],
};

function fact(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function binom(a: number, k: number): number {
  let r = 1;
  for (let i = 0; i < k; i++) r *= (a - i) / (i + 1);
  return r;
}

function series(term: (k: number) => number, n = 40): number {
  let s = 0;
  for (let k = 0; k < n; k++) s += term(k);
  return s;
}
