# Contributing

Thanks for helping improve Uni Math Sheets! Corrections from students and teachers are very welcome.

1. Fork the repo and create a branch: `git checkout -b fix/my-change`.
2. `npm install`, then `npm run dev`.
3. Sheets live in `src/content/*.ts`. Every item has a Bulgarian and an English name; the formula (`tex`) is shared, so keep it free of words and decimal points (use `\tg`, `\arctg`, `\Id` for notation that differs between languages).
4. **Add a `check` to every formula you can.** The test suite verifies it numerically (limits, derivatives, antiderivatives, definite integrals, identities, matrix results). A formula without a check is shown without the ✓ badge.
5. Before opening a PR, run:
   ```bash
   npm run lint && npm run check && npm test && npm run build
   ```
6. Use [Conventional Commits](https://www.conventionalcommits.org/) and add an entry under *Unreleased* in `CHANGELOG.md`.
