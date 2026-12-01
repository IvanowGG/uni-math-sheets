import { defineConfig } from 'astro/config';

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/uni-math-sheets/").
export default defineConfig({
  site: 'https://ivanowgg.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
