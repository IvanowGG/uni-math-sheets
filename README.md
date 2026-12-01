<div align="center">

<img src="public/favicon.svg" width="80" alt="Uni Math Sheets logo" />

# Uni Math Sheets · Математически пищови

**Bilingual (Bulgarian / English) university math cheat sheets: limits, derivatives, integrals and linear algebra. Every formula that can be checked is verified by numeric tests.**

[![CI](https://github.com/IvanowGG/uni-math-sheets/actions/workflows/ci.yml/badge.svg)](https://github.com/IvanowGG/uni-math-sheets/actions/workflows/ci.yml)
[![Pages](https://github.com/IvanowGG/uni-math-sheets/actions/workflows/pages.yml/badge.svg)](https://ivanowgg.github.io/uni-math-sheets/)
[![Release](https://img.shields.io/github/v/release/IvanowGG/uni-math-sheets?sort=semver)](https://github.com/IvanowGG/uni-math-sheets/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Astro](https://img.shields.io/badge/Astro-7-ff5d01?logo=astro&logoColor=white)
![KaTeX](https://img.shields.io/badge/KaTeX-0.19-329894)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)

[**Отвори на български →**](https://ivanowgg.github.io/uni-math-sheets/bg/) · [**Open in English →**](https://ivanowgg.github.io/uni-math-sheets/en/)

<img src="docs/screenshots/limits-bg.png" alt="The limits sheet in Bulgarian" width="900" />

</div>

## Features

- **Four sheets in course order**: limits, derivatives, integrals, linear algebra. 111 formulas in total, each with a short name and, where useful, a note on conditions and common mistakes.
- **Verified math**: 87 formulas carry a numeric check that runs in the test suite on every push: limits are approached from both sides, derivatives and antiderivatives are compared by central differences, definite integrals by Simpson's rule, matrix results are recomputed with an independent implementation. Verified formulas show a ✓ badge. Mutation tests prove that the checks reject wrong formulas.
- **Bulgarian and English** at `/bg/` and `/en/` with a switch that keeps the formula you are looking at. Notation follows each tradition: `tg x`, `arctg x` and the identity matrix `E` in Bulgarian, `tan x`, `arctan x` and `I` in English.
- **KaTeX rendered at build time**: pages load instantly and work without JavaScript.
- **Exact SVG graphs computed at build time**: sin x / x with its removable singularity, a rational function with vertical and oblique asymptotes, x³ − 3x with extrema, inflection point and tangent, the area between y = x and y = x², and the parallelogram whose area is a determinant. Poles are detected so no false vertical lines are drawn.
- **Search** across every sheet (press <kbd>/</kbd>): accent-insensitive ("lopital" finds L’Hôpital), arrow keys + <kbd>Enter</kbd> jump straight to the formula.
- **Print / PDF**: A4, two columns, ink-friendly colours; cards never split across columns. [Sample PDF](docs/limits-en.pdf).
- **Copy LaTeX** button on every formula, deep links to every formula (`#sarrus`).
- **Graph-paper light theme and blackboard dark theme**, responsive down to phones, accessible (landmarks, skip link, ARIA combobox).

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321/bg/
```

## Installation

| Way | How |
| --- | --- |
| **Use it online** | <https://ivanowgg.github.io/uni-math-sheets/> (picks Bulgarian or English from your browser). |
| **Release zip** | Download `uni-math-sheets-vX.Y.Z.zip` from [Releases](https://github.com/IvanowGG/uni-math-sheets/releases) and serve it at the root of any static host (`npx serve .`). |
| **From source** | `npm install && npm run build`; the static site is in `dist/`. Set `BASE_PATH=/sub/path/` to host it under a sub-path. |
| **Print a sheet** | Open a sheet and press **Print / PDF** (or <kbd>Ctrl</kbd>+<kbd>P</kbd>). |

## Usage

- `/bg/` and `/en/` list the sheets; each sheet has a table of contents and numbered figures.
- Click a formula title to get a link to it; hover a card for the **TeX** button.
- Search from any page with <kbd>/</kbd>.

## Configuration

| Variable | Where | Meaning |
| --- | --- | --- |
| `BASE_PATH` | build time | Public base path. The Pages workflow sets `/<repo>/`; default `/`. |
| `ums-theme` | `localStorage` | `light` or `dark` once you toggle the theme (otherwise the system setting). |

## Screenshots

| | |
| --- | --- |
| ![Home in English](docs/screenshots/home-en.png) | ![Integrals in dark mode](docs/screenshots/integrals-dark.png) |
| Home page (English) | Integrals, applications and the area graph (dark) |
| ![Search](docs/screenshots/search-bg.png) | ![Derivatives in dark mode](docs/screenshots/derivatives-dark.png) |
| Search in Bulgarian | Derivatives: extrema, convexity and the x³ − 3x graph |
| ![Print view](docs/screenshots/print-en.png) | <img src="docs/screenshots/mobile-bg.png" alt="Phone layout" width="260" /> |
| Print layout (A4, two columns) | Phone layout |

## Architecture

```
src/
├── content/              # the sheets as typed data (bilingual names/notes, shared TeX, numeric checks)
│   ├── limits.ts  derivatives.ts  integrals.ts  linear-algebra.ts
│   └── math.test.ts      # runs every check, renders every formula in both languages
├── lib/
│   ├── types.ts          # Sheet / Section / Item / Check / GraphSpec
│   ├── tex.ts            # KaTeX with per-language macros, inline math in notes
│   ├── plot.ts           # sampling with pole detection, area paths, ticks
│   ├── matrix.ts         # det (Laplace + Sarrus), inverse, Cramer, rank: used to verify the LA sheet
│   ├── search.ts find.ts # build-time index + tiny client-side search
│   └── i18n.ts           # UI strings, base-path aware URLs
├── components/Graph.astro
├── layouts/Base.astro    # header, search, language and theme switch
├── pages/[lang]/index.astro, pages/[lang]/[sheet].astro, pages/index.astro (language redirect)
└── styles/global.css     # graph paper / blackboard themes, print CSS
```

## Development & tests

```bash
npm run lint     # ESLint
npm run check    # astro check (TypeScript in .astro files)
npm test         # Vitest: 113 tests (formula checks, KaTeX rendering, translations, plot, search, matrices)
npm run build    # static site in dist/
```

The tests also enforce the bilingual rules: no Cyrillic in English texts, no words or decimal points inside shared formulas, unique anchors.

## Roadmap

- Series and multivariable calculus sheets
- Pre-built PDFs attached to each release
- Self-test quizzes per sheet

## License

[MIT](LICENSE) © Ivailo Ivanov
