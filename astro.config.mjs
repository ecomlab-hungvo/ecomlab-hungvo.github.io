// Ecom LAB: static site. Pages keep their .html names (lesson-1-1.html), same as before Astro.
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ecomlab-hungvo.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'file' },
  compressHTML: false,
  integrations: [
    mdx(),
    // sitemap-index.xml + sitemap-0.xml from the live build (published courses only).
    // Pages are built as files (about.html), so the URLs get .html to match the live site and the canonical tags.
    sitemap({ serialize(item) { if (!item.url.endsWith('/') && !item.url.endsWith('.html')) item.url += '.html'; return item; } })
  ],
  devToolbar: { enabled: false }
});
