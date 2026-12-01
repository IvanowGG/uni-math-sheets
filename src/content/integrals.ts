import type { Sheet } from '../lib/types';

const t = String.raw;
const pos = [0.4, 1.1, 2.5, 4];
const unit = [-0.7, -0.2, 0.3, 0.8];

export const integrals: Sheet = {
  slug: 'integrals',
  hue: 25,
  title: { bg: 'Интеграли', en: 'Integrals' },
  summary: {
    bg: 'Таблица на неопределените интеграли, субституция, интегриране по части, определен интеграл и приложения.',
    en: 'Table of indefinite integrals, substitution, integration by parts, definite integrals and applications.',
  },
  sections: [
    {
      id: 'table',
      title: { bg: 'Таблица на основните интеграли', en: 'Table of basic integrals' },
      intro: {
        bg: 'Навсякъде + C; всеки ред се проверява с диференциране: \\(F\'(x)=f(x)\\).',
        en: 'Add + C everywhere; check any line by differentiating: \\(F\'(x)=f(x)\\).',
      },
      items: [
        {
          id: 'power',
          name: { bg: 'Степенна', en: 'Power' },
          tex: t`\int x^{n}\,dx=\frac{x^{n+1}}{n+1}+C,\quad n\neq -1`,
          check: { kind: 'antiderivative', f: (x) => x ** 2.5, F: (x) => x ** 3.5 / 3.5, points: pos },
        },
        {
          id: 'one-over-x',
          name: { bg: '1/x', en: '1/x' },
          tex: t`\int\frac{dx}{x}=\ln|x|+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / x, F: (x) => Math.log(Math.abs(x)), points: [-3, -0.5, 0.5, 3] },
        },
        {
          id: 'exp',
          name: { bg: 'Експонента', en: 'Exponential' },
          tex: t`\int e^{x}\,dx=e^{x}+C,\qquad \int a^{x}\,dx=\frac{a^{x}}{\ln a}+C`,
          check: { kind: 'antiderivative', f: (x) => 2 ** x, F: (x) => 2 ** x / Math.LN2, points: pos },
        },
        {
          id: 'sin',
          name: { bg: 'Синус и косинус', en: 'Sine and cosine' },
          tex: t`\int\sin x\,dx=-\cos x+C,\qquad \int\cos x\,dx=\sin x+C`,
          check: { kind: 'antiderivative', f: Math.sin, F: (x) => -Math.cos(x), points: pos },
        },
        {
          id: 'sec2',
          name: { bg: '1/cos² и 1/sin²', en: '1/cos² and 1/sin²' },
          tex: t`\int\frac{dx}{\cos^{2}x}=\tg x+C,\qquad \int\frac{dx}{\sin^{2}x}=-\cotg x+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / Math.sin(x) ** 2, F: (x) => -1 / Math.tan(x), points: [0.4, 1.1, 2.5] },
        },
        {
          id: 'atan',
          name: { bg: 'Аркустангенс', en: 'Arctangent' },
          tex: t`\int\frac{dx}{x^{2}+a^{2}}=\frac{1}{a}\arctg\frac{x}{a}+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / (x * x + 4), F: (x) => Math.atan(x / 2) / 2, points: [-2, 0.5, 3] },
        },
        {
          id: 'asin',
          name: { bg: 'Аркуссинус', en: 'Arcsine' },
          tex: t`\int\frac{dx}{\sqrt{a^{2}-x^{2}}}=\arcsin\frac{x}{a}+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / Math.sqrt(9 - x * x), F: (x) => Math.asin(x / 3), points: [-2, 0.5, 2.5] },
        },
        {
          id: 'log-diff',
          name: { bg: '„Висок“ логаритъм', en: 'Logarithmic (difference of squares)' },
          tex: t`\int\frac{dx}{x^{2}-a^{2}}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / (x * x - 4), F: (x) => Math.log(Math.abs((x - 2) / (x + 2))) / 4, points: [-3, 0.5, 3] },
        },
        {
          id: 'long-log',
          name: { bg: '„Дълъг“ логаритъм', en: 'Long logarithm' },
          tex: t`\int\frac{dx}{\sqrt{x^{2}+k}}=\ln\left|x+\sqrt{x^{2}+k}\right|+C`,
          check: { kind: 'antiderivative', f: (x) => 1 / Math.sqrt(x * x + 5), F: (x) => Math.log(Math.abs(x + Math.sqrt(x * x + 5))), points: [-2, 0.5, 3] },
        },
        {
          id: 'tan-int',
          name: { bg: 'Тангенс', en: 'Tangent' },
          tex: t`\int\tg x\,dx=-\ln|\cos x|+C`,
          check: { kind: 'antiderivative', f: Math.tan, F: (x) => -Math.log(Math.abs(Math.cos(x))), points: [0.3, 1.1, 2.5] },
        },
        {
          id: 'ln-int',
          name: { bg: 'Логаритъм', en: 'Logarithm' },
          tex: t`\int\ln x\,dx=x\ln x-x+C`,
          check: { kind: 'antiderivative', f: Math.log, F: (x) => x * Math.log(x) - x, points: pos },
        },
      ],
    },
    {
      id: 'methods',
      title: { bg: 'Методи на интегриране', en: 'Integration methods' },
      items: [
        {
          id: 'substitution',
          name: { bg: 'Субституция', en: 'Substitution' },
          tex: t`\int f\bigl(\varphi(t)\bigr)\,\varphi'(t)\,dt=\int f(x)\,dx,\qquad x=\varphi(t)`,
        },
        {
          id: 'subst-ex',
          name: { bg: 'Пример: субституция', en: 'Example: substitution' },
          tex: t`\int 2x\,e^{x^{2}}\,dx\ \overset{t=x^{2}}{=}\ \int e^{t}\,dt=e^{x^{2}}+C`,
          check: { kind: 'antiderivative', f: (x) => 2 * x * Math.exp(x * x), F: (x) => Math.exp(x * x), points: unit },
        },
        {
          id: 'parts',
          name: { bg: 'Интегриране по части', en: 'Integration by parts' },
          tex: t`\int u\,dv=u\,v-\int v\,du`,
          note: {
            bg: 'За u избираме множителя, който се опростява при диференциране: полином, ln x, arctg x.',
            en: 'Choose as u the factor that gets simpler when differentiated: a polynomial, ln x, arctan x.',
          },
        },
        {
          id: 'parts-ex1',
          name: { bg: 'Пример: x eˣ', en: 'Example: x eˣ' },
          tex: t`\int x\,e^{x}\,dx=x\,e^{x}-\int e^{x}\,dx=(x-1)\,e^{x}+C`,
          check: { kind: 'antiderivative', f: (x) => x * Math.exp(x), F: (x) => (x - 1) * Math.exp(x), points: unit },
        },
        {
          id: 'parts-ex2',
          name: { bg: 'Пример: x cos x', en: 'Example: x cos x' },
          tex: t`\int x\cos x\,dx=x\sin x+\cos x+C`,
          check: { kind: 'antiderivative', f: (x) => x * Math.cos(x), F: (x) => x * Math.sin(x) + Math.cos(x), points: pos },
        },
        {
          id: 'partial',
          name: { bg: 'Елементарни дроби', en: 'Partial fractions' },
          tex: t`\frac{1}{(x-1)(x+2)}=\frac{1}{3}\left(\frac{1}{x-1}-\frac{1}{x+2}\right)`,
          check: { kind: 'identity', lhs: (x) => 1 / ((x - 1) * (x + 2)), rhs: (x) => (1 / (x - 1) - 1 / (x + 2)) / 3, points: [-3, 0, 2, 5] },
        },
        {
          id: 'weierstrass',
          name: { bg: 'Универсална субституция', en: 'Weierstrass substitution' },
          tex: t`t=\tg\frac{x}{2}:\quad \sin x=\frac{2t}{1+t^{2}},\quad \cos x=\frac{1-t^{2}}{1+t^{2}},\quad dx=\frac{2\,dt}{1+t^{2}}`,
          check: { kind: 'identity', lhs: Math.cos, rhs: (x) => (1 - Math.tan(x / 2) ** 2) / (1 + Math.tan(x / 2) ** 2), points: [-2, 0.5, 2.5] },
        },
      ],
    },
    {
      id: 'definite',
      title: { bg: 'Определен интеграл', en: 'Definite integral' },
      items: [
        {
          id: 'newton-leibniz',
          name: { bg: 'Формула на Нютон–Лайбниц', en: 'Newton–Leibniz formula' },
          tex: t`\int_{a}^{b}f(x)\,dx=F(b)-F(a),\qquad F'=f`,
        },
        {
          id: 'props',
          name: { bg: 'Свойства', en: 'Properties' },
          tex: t`\int_{a}^{b}f=-\int_{b}^{a}f,\qquad \int_{a}^{b}f=\int_{a}^{c}f+\int_{c}^{b}f`,
        },
        {
          id: 'ex-x2',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\int_{0}^{1}x^{2}\,dx=\left.\frac{x^{3}}{3}\right|_{0}^{1}=\frac{1}{3}`,
          check: { kind: 'definite', f: (x) => x * x, a: 0, b: 1, value: 1 / 3 },
        },
        {
          id: 'ex-sin',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\int_{0}^{\pi}\sin x\,dx=\bigl[-\cos x\bigr]_{0}^{\pi}=2`,
          check: { kind: 'definite', f: Math.sin, a: 0, b: Math.PI, value: 2 },
        },
        {
          id: 'ex-atan',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\int_{0}^{1}\frac{dx}{1+x^{2}}=\arctg 1=\frac{\pi}{4}`,
          check: { kind: 'definite', f: (x) => 1 / (1 + x * x), a: 0, b: 1, value: Math.PI / 4 },
        },
        {
          id: 'ex-ln',
          name: { bg: 'Пример', en: 'Example' },
          tex: t`\int_{1}^{e}\ln x\,dx=\bigl[x\ln x-x\bigr]_{1}^{e}=1`,
          check: { kind: 'definite', f: Math.log, a: 1, b: Math.E, value: 1 },
        },
      ],
    },
    {
      id: 'applications',
      title: { bg: 'Приложения', en: 'Applications' },
      items: [
        {
          id: 'area',
          name: { bg: 'Лице между две криви', en: 'Area between curves' },
          tex: t`S=\int_{a}^{b}\bigl(f(x)-g(x)\bigr)\,dx,\qquad \int_{0}^{1}(x-x^{2})\,dx=\frac{1}{6}`,
          check: { kind: 'definite', f: (x) => x - x * x, a: 0, b: 1, value: 1 / 6 },
        },
        {
          id: 'volume',
          name: { bg: 'Обем на ротационно тяло', en: 'Volume of revolution' },
          tex: t`V=\pi\int_{a}^{b}f^{2}(x)\,dx,\qquad \pi\int_{-r}^{r}(r^{2}-x^{2})\,dx=\frac{4}{3}\pi r^{3}`,
          check: { kind: 'definite', f: (x) => Math.PI * (4 - x * x), a: -2, b: 2, value: (4 / 3) * Math.PI * 8 },
        },
        {
          id: 'arc',
          name: { bg: 'Дължина на дъга', en: 'Arc length' },
          tex: t`L=\int_{a}^{b}\sqrt{1+\bigl(f'(x)\bigr)^{2}}\,dx`,
          check: { kind: 'definite', f: () => Math.sqrt(1 + 0.75 ** 2), a: 0, b: 4, value: 5 },
        },
        {
          id: 'improper',
          name: { bg: 'Несобствен интеграл', en: 'Improper integral' },
          tex: t`\int_{1}^{\infty}\frac{dx}{x^{p}}=\frac{1}{p-1}\ \ (p>1),\qquad p\le 1\ \Rightarrow\ \infty`,
          check: { kind: 'exact', actual: () => improper((x) => 1 / (x * x), 1), expected: 1 },
        },
        {
          id: 'gauss',
          name: { bg: 'Интеграл на Поасон', en: 'Gaussian integral' },
          tex: t`\int_{-\infty}^{\infty}e^{-x^{2}}\,dx=\sqrt{\pi}`,
          check: { kind: 'definite', f: (x) => Math.exp(-x * x), a: -10, b: 10, value: Math.sqrt(Math.PI) },
        },
      ],
      graph: {
        caption: {
          bg: 'Лицето между y = x и y = x² в [0; 1] е 1/6.',
          en: 'The area between y = x and y = x² on [0; 1] is 1/6.',
        },
        x: [-0.4, 1.6],
        y: [-0.3, 1.6],
        curves: [
          { f: (x) => x, color: 1, label: 'y = x' },
          { f: (x) => x * x, color: 3, label: 'y = x²' },
        ],
        shade: { f: (x) => x, g: (x) => x * x, a: 0, b: 1 },
        points: [
          { x: 0, y: 0 },
          { x: 1, y: 1, label: '(1; 1)' },
        ],
      },
    },
  ],
};

/** ∫_a^∞ f via the substitution x = a/u (u in (0, 1]) and Simpson's rule. */
function improper(f: (x: number) => number, a: number): number {
  // u = 0 is approached, not evaluated, so the integrand's limit there is used.
  const g = (u: number) => {
    const v = Math.max(u, 1e-9);
    return (f(a / v) * a) / (v * v);
  };
  const n = 2000;
  const h = 1 / n;
  let s = g(0) + g(1);
  for (let i = 1; i < n; i++) s += g(i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}
