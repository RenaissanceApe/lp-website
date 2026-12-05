// Astro builds the site into dist/ as plain static files: no adapter, no server code,
// no client framework, no integrations. See _docs/ASTRO.md.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.lumenandpixel.com',
  output: 'static',
  build: {
    // src/pages/about.astro -> about.html, src/pages/pt/index.astro -> pt/index.html,
    // so every URL stays exactly what it is on the static site.
    format: 'preserve',
    // Never move a page's <style> or <script> out into /_astro/ files.
    inlineStylesheets: 'always',
  },
  // Keep the HTML as written; the compare tool reads it line by line against the old site.
  compressHTML: false,
  // Pages ship no client-side Astro code; the dev toolbar is a dev-server-only extra.
  devToolbar: { enabled: false },
  // No prefetch, no image service, no i18n routing: links are plain relative <a href>.
  prefetch: false,
});
