# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-01

### Added
- Four bilingual (Bulgarian/English) sheets: limits, derivatives, integrals, linear algebra (111 formulas).
- Numeric verification of 87 formulas in the test suite, plus mutation tests that prove the checks reject wrong formulas.
- KaTeX rendered at build time with per-language notation (tg/tan, arctg/arctan, E/I).
- SVG graphs computed at build time: sin x / x, asymptotes, extrema and inflection, area between curves, a parallelogram spanned by two vectors.
- Search across all sheets (accent-insensitive, keyboard navigation, `/` shortcut), language switch that keeps the current formula.
- Print stylesheet: A4, two columns, ink-friendly colours.
- Light ("graph paper") and dark ("blackboard") themes, responsive layout.
- GitHub Pages deployment, CI and release workflows.

[Unreleased]: https://github.com/IvanowGG/uni-math-sheets/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/IvanowGG/uni-math-sheets/releases/tag/v1.0.0
