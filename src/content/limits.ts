import type { Sheet } from '../lib/types';

const t = String.raw;

export const limits: Sheet = {
  slug: 'limits',
  hue: 255,
  title: { bg: 'Граници', en: 'Limits' },
  summary: {
    bg: 'Основни граници, неопределености, правило на Лопитал, непрекъснатост и асимптоти.',
    en: 'Standard limits, indeterminate forms, L’Hôpital’s rule, continuity and asymptotes.',
  },
  sections: [
    {
      id: 'standard',
      title: { bg: 'Основни (забележителни) граници', en: 'Standard limits' },
      intro: {
        bg: 'Запомнят се наизуст; почти всяка задача се свежда до някоя от тях.',
        en: 'Learn these by heart; most exercises reduce to one of them.',
      },
      items: [
        {
          id: 'sinx-x',
          name: { bg: 'Първа забележителна граница', en: 'First remarkable limit' },
          tex: t`\lim_{x\to 0}\frac{\sin x}{x}=1`,
          check: { kind: 'limit', f: (x) => Math.sin(x) / x, at: 0, value: 1 },
        },
        {
          id: 'one-minus-cos',
          name: { bg: 'Косинус', en: 'Cosine' },
          tex: t`\lim_{x\to 0}\frac{1-\cos x}{x^2}=\frac{1}{2}`,
          check: { kind: 'limit', f: (x) => (1 - Math.cos(x)) / x ** 2, at: 0, value: 0.5 },
        },
        {
          id: 'tan-x',
          name: { bg: 'Тангенс', en: 'Tangent' },
          tex: t`\lim_{x\to 0}\frac{\tg x}{x}=1`,
          check: { kind: 'limit', f: (x) => Math.tan(x) / x, at: 0, value: 1 },
        },
        {
          id: 'arcsin-x',
          name: { bg: 'Аркуссинус', en: 'Arcsine' },
          tex: t`\lim_{x\to 0}\frac{\arcsin x}{x}=1`,
          check: { kind: 'limit', f: (x) => Math.asin(x) / x, at: 0, value: 1 },
        },
        {
          id: 'e-inf',
          name: { bg: 'Втора забележителна граница', en: 'Second remarkable limit' },
          tex: t`\lim_{x\to\infty}\left(1+\frac{1}{x}\right)^{x}=e`,
          check: { kind: 'limit', f: (x) => (1 + 1 / x) ** x, at: 'inf', value: Math.E },
        },
        {
          id: 'e-zero',
          name: { bg: 'Същата при x → 0', en: 'The same as x → 0' },
          tex: t`\lim_{x\to 0}(1+x)^{1/x}=e`,
          check: { kind: 'limit', f: (x) => (1 + x) ** (1 / x), at: 0, value: Math.E },
        },
        {
          id: 'exp-1',
          name: { bg: 'Експонента', en: 'Exponential' },
          tex: t`\lim_{x\to 0}\frac{e^{x}-1}{x}=1`,
          check: { kind: 'limit', f: (x) => Math.expm1(x) / x, at: 0, value: 1 },
        },
        {
          id: 'ax-1',
          name: { bg: 'Показателна функция', en: 'Exponential, base a' },
          tex: t`\lim_{x\to 0}\frac{a^{x}-1}{x}=\ln a,\quad a>0`,
          check: { kind: 'limit', f: (x) => (2 ** x - 1) / x, at: 0, value: Math.LN2 },
        },
        {
          id: 'ln-1x',
          name: { bg: 'Логаритъм', en: 'Logarithm' },
          tex: t`\lim_{x\to 0}\frac{\ln(1+x)}{x}=1`,
          check: { kind: 'limit', f: (x) => Math.log1p(x) / x, at: 0, value: 1 },
        },
        {
          id: 'power-1',
          name: { bg: 'Степен', en: 'Power' },
          tex: t`\lim_{x\to 0}\frac{(1+x)^{\alpha}-1}{x}=\alpha`,
          check: { kind: 'limit', f: (x) => ((1 + x) ** 2.5 - 1) / x, at: 0, value: 2.5 },
        },
        {
          id: 'poly-exp',
          name: { bg: 'Експонентата расте най-бързо', en: 'Exponentials beat powers' },
          tex: t`\lim_{x\to\infty}\frac{x^{n}}{e^{x}}=0,\qquad \lim_{x\to\infty}\frac{\ln x}{x^{n}}=0\quad(n>0)`,
          check: { kind: 'limit', f: (x) => x ** 3 / Math.exp(x), at: 'inf', value: 0 },
        },
        {
          id: 'xlnx',
          name: { bg: 'x ln x в нулата', en: 'x ln x at zero' },
          tex: t`\lim_{x\to 0^{+}}x\ln x=0`,
          check: { kind: 'limit', f: (x) => x * Math.log(x), at: 0, side: '+', value: 0 },
        },
      ],
      graph: {
        caption: {
          bg: 'y = sin x / x не е дефинирана при x = 0, но границата е 1 (празната точка).',
          en: 'y = sin x / x is undefined at x = 0, yet the limit is 1 (the hollow point).',
        },
        x: [-10, 10],
        y: [-0.5, 1.4],
        curves: [{ f: (x) => (x === 0 ? NaN : Math.sin(x) / x), color: 1, label: 'sin x / x' }],
        lines: [{ k: 0, b: 1 }],
        points: [{ x: 0, y: 1, label: '(0; 1)', hollow: true }],
      },
    },
    {
      id: 'rules',
      title: { bg: 'Правила и неопределености', en: 'Rules and indeterminate forms' },
      items: [
        {
          id: 'arith',
          name: { bg: 'Аритметика на границите', en: 'Limit laws' },
          tex: t`\lim(f\pm g)=\lim f\pm\lim g,\quad \lim(fg)=\lim f\cdot\lim g,\quad \lim\frac{f}{g}=\frac{\lim f}{\lim g}`,
          note: {
            bg: 'Само ако двете граници съществуват (и са крайни), а при деление \\(\\lim g\\neq 0\\).',
            en: 'Only if both limits exist (and are finite); for the quotient also \\(\\lim g\\neq 0\\).',
          },
        },
        {
          id: 'squeeze',
          name: { bg: 'Теорема за двамата полицаи', en: 'Squeeze theorem' },
          tex: t`g(x)\le f(x)\le h(x),\ \lim g=\lim h=L\ \Rightarrow\ \lim f=L`,
        },
        {
          id: 'forms',
          name: { bg: 'Неопределености', en: 'Indeterminate forms' },
          tex: t`\frac{0}{0},\quad \frac{\infty}{\infty},\quad 0\cdot\infty,\quad \infty-\infty,\quad 1^{\infty},\quad 0^{0},\quad \infty^{0}`,
          note: {
            bg: 'Свеждат се до 0/0 или ∞/∞ с преобразувания или чрез \\(u^{v}=e^{v\\ln u}\\).',
            en: 'Reduce them to 0/0 or ∞/∞ by algebra, or via \\(u^{v}=e^{v\\ln u}\\).',
          },
        },
        {
          id: 'lhopital',
          name: { bg: 'Правило на Лопитал', en: 'L’Hôpital’s rule' },
          tex: t`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`,
          note: {
            bg: 'При вид 0/0 или ∞/∞, ако дясната граница съществува и \\(g\'(x)\\neq 0\\) около a. Диференцираме числителя и знаменателя поотделно, а не като частно.',
            en: 'For 0/0 or ∞/∞ when the right-hand limit exists and \\(g\'(x)\\neq 0\\) near a. Differentiate numerator and denominator separately, not as a quotient.',
          },
        },
        {
          id: 'one-inf',
          name: { bg: 'Степенно-показателни граници (1 на степен ∞)', en: 'Power–exponential limits (1 to the power ∞)' },
          tex: t`u\to 1,\ v\to\infty:\quad \lim u^{v}=e^{\lim v\,(u-1)}`,
          check: {
            kind: 'limit',
            f: (x) => (1 + 3 / x) ** x,
            at: 'inf',
            value: Math.exp(3),
          },
        },
        {
          id: 'equiv',
          name: { bg: 'Еквивалентни безкрайно малки (x → 0)', en: 'Equivalent infinitesimals (x → 0)' },
          tex: t`\sin x\sim\tg x\sim\arcsin x\sim\ln(1+x)\sim e^{x}-1\sim x,\qquad 1-\cos x\sim\frac{x^{2}}{2}`,
          note: {
            bg: 'Може да се заместват само в произведения и частни, не в суми.',
            en: 'Substitute them only in products and quotients, never in sums.',
          },
        },
      ],
    },
    {
      id: 'examples',
      title: { bg: 'Решени примери', en: 'Worked examples' },
      items: [
        {
          id: 'rational-inf',
          name: { bg: 'Рационална функция при ∞', en: 'Rational function at ∞' },
          tex: t`\lim_{x\to\infty}\frac{3x^{2}-x}{5x^{2}+2}=\lim_{x\to\infty}\frac{3-\frac{1}{x}}{5+\frac{2}{x^{2}}}=\frac{3}{5}`,
          check: { kind: 'limit', f: (x) => (3 * x * x - x) / (5 * x * x + 2), at: 'inf', value: 0.6 },
        },
        {
          id: 'sin5x',
          name: { bg: 'Смяна на променливата', en: 'Change of variable' },
          tex: t`\lim_{x\to 0}\frac{\sin 5x}{x}=5\lim_{x\to 0}\frac{\sin 5x}{5x}=5`,
          check: { kind: 'limit', f: (x) => Math.sin(5 * x) / x, at: 0, value: 5 },
        },
        {
          id: 'e2',
          name: { bg: 'Към числото e', en: 'Towards e' },
          tex: t`\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^{x}=\lim_{x\to\infty}\left[\left(1+\frac{2}{x}\right)^{x/2}\right]^{2}=e^{2}`,
          check: { kind: 'limit', f: (x) => (1 + 2 / x) ** x, at: 'inf', value: Math.exp(2) },
        },
        {
          id: 'conjugate',
          name: { bg: 'Умножаване по спрегнатото', en: 'Multiply by the conjugate' },
          tex: t`\lim_{x\to\infty}\left(\sqrt{x^{2}+x}-x\right)=\lim_{x\to\infty}\frac{x}{\sqrt{x^{2}+x}+x}=\frac{1}{2}`,
          check: { kind: 'limit', f: (x) => x / (Math.sqrt(x * x + x) + x), at: 'inf', value: 0.5 },
        },
        {
          id: 'equiv-ex',
          name: { bg: 'С еквивалентности', en: 'Using equivalences' },
          tex: t`\lim_{x\to 0}\frac{e^{2x}-1}{\sin 3x}=\lim_{x\to 0}\frac{2x}{3x}=\frac{2}{3}`,
          check: { kind: 'limit', f: (x) => Math.expm1(2 * x) / Math.sin(3 * x), at: 0, value: 2 / 3 },
        },
        {
          id: 'lhopital-ex',
          name: { bg: 'Лопитал', en: 'L’Hôpital' },
          tex: t`\lim_{x\to 0}\frac{x-\sin x}{x^{3}}=\lim_{x\to 0}\frac{1-\cos x}{3x^{2}}=\lim_{x\to 0}\frac{\sin x}{6x}=\frac{1}{6}`,
          check: { kind: 'limit', f: (x) => (x - Math.sin(x)) / x ** 3, at: 0, value: 1 / 6 },
        },
      ],
    },
    {
      id: 'continuity',
      title: { bg: 'Непрекъснатост и асимптоти', en: 'Continuity and asymptotes' },
      items: [
        {
          id: 'continuous',
          name: { bg: 'Непрекъснатост в точка', en: 'Continuity at a point' },
          tex: t`\lim_{x\to a^{-}}f(x)=\lim_{x\to a^{+}}f(x)=f(a)`,
          note: {
            bg: 'Ако двете едностранни граници са крайни, но различни, a е точка на скок (прекъсване от I род).',
            en: 'If both one-sided limits are finite but different, a is a jump discontinuity (first kind).',
          },
        },
        {
          id: 'vertical',
          name: { bg: 'Вертикална асимптота', en: 'Vertical asymptote' },
          tex: t`x=a:\quad \lim_{x\to a^{-}}f(x)=\pm\infty\ \ \lor\ \ \lim_{x\to a^{+}}f(x)=\pm\infty`,
        },
        {
          id: 'oblique',
          name: { bg: 'Наклонена асимптота', en: 'Oblique asymptote' },
          tex: t`y=kx+b:\quad k=\lim_{x\to\pm\infty}\frac{f(x)}{x},\qquad b=\lim_{x\to\pm\infty}\bigl(f(x)-kx\bigr)`,
          note: {
            bg: 'При k = 0 асимптотата е хоризонтална: y = b.',
            en: 'When k = 0 the asymptote is horizontal: y = b.',
          },
        },
        {
          id: 'asym-k',
          name: { bg: 'Пример: k', en: 'Example: k' },
          tex: t`f(x)=\frac{x^{2}+1}{x-1}:\quad k=\lim_{x\to\infty}\frac{x^{2}+1}{x^{2}-x}=1`,
          check: { kind: 'limit', f: (x) => (x * x + 1) / (x * x - x), at: 'inf', value: 1 },
        },
        {
          id: 'asym-b',
          name: { bg: 'Пример: b', en: 'Example: b' },
          tex: t`b=\lim_{x\to\infty}\left(\frac{x^{2}+1}{x-1}-x\right)=\lim_{x\to\infty}\frac{x+1}{x-1}=1`,
          check: { kind: 'limit', f: (x) => (x * x + 1) / (x - 1) - x, at: 'inf', value: 1 },
        },
        {
          id: 'asym-v',
          name: { bg: 'Пример: вертикална', en: 'Example: vertical' },
          tex: t`\lim_{x\to 1^{+}}\frac{x^{2}+1}{x-1}=+\infty,\qquad \lim_{x\to 1^{-}}\frac{x^{2}+1}{x-1}=-\infty`,
          check: { kind: 'limit', f: (x) => 1 / ((x * x + 1) / (x - 1)), at: 1, side: '+', value: 0 },
        },
      ],
      graph: {
        caption: {
          bg: 'f(x) = (x² + 1)/(x − 1): вертикална асимптота x = 1 и наклонена y = x + 1.',
          en: 'f(x) = (x² + 1)/(x − 1): vertical asymptote x = 1 and oblique asymptote y = x + 1.',
        },
        x: [-6, 8],
        y: [-10, 14],
        curves: [{ f: (x) => (x * x + 1) / (x - 1), color: 1, label: 'f(x)' }],
        vlines: [1],
        lines: [{ k: 1, b: 1, label: 'y = x + 1' }],
      },
    },
  ],
};
