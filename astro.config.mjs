// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import spindImages from './src/integrations/images.mjs';
import preloadModules from './src/integrations/preload-modules.mjs';

// Hosted on Azure Static Web Apps at www.spind.tech (spind.tech 301-redirects to www at Loopia). SITE_URL, a GitHub repository
// variable read by the deploy workflow, overrides it. Used for canonical URLs, Open Graph and the sitemap.
const SITE = process.env.SITE_URL || 'https://www.spind.tech';

/**
 * Dev server only: saves the use case pictures rendered on /dev/stills (src/pages/dev/[tool].astro).
 * POST /__stills?slug=<slug> with a PNG body → public/images/use-cases/<slug>-400.webp and -800.webp.
 */
const stillsWriter = {
  name: 'spind-stills',
  apply: /** @type {const} */ ('serve'),
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    server.middlewares.use('/__stills', async (req, res) => {
      const slug = new URL(req.url ?? '', 'http://dev').searchParams.get('slug') ?? '';
      if (req.method !== 'POST' || !/^[a-z0-9-]+$/.test(slug)) {
        res.statusCode = 400;
        res.end();
        return;
      }
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const { default: sharp } = await import('sharp');
      const { mkdir } = await import('node:fs/promises');
      const png = Buffer.concat(chunks);
      // ?preview=1: a PNG for review in .astro/stills-preview (ignored by git), nothing is published.
      if (new URL(req.url ?? '', 'http://dev').searchParams.get('preview')) {
        const prev = new URL('./.astro/stills-preview/', import.meta.url);
        await mkdir(prev, { recursive: true });
        await sharp(png).resize(800, 800, { kernel: 'lanczos3' }).flatten({ background: '#DAE1E9' }).png().toFile(new URL(`${slug}.png`, prev).pathname);
        res.statusCode = 204;
        res.end();
        return;
      }
      const dir = new URL('./public/images/use-cases/', import.meta.url);
      await mkdir(dir, { recursive: true });
      for (const w of [400, 800]) {
        await sharp(png).resize(w, w, { kernel: 'lanczos3' }).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(new URL(`${slug}-${w}.webp`, dir).pathname);
      }
      res.statusCode = 204;
      res.end();
    });
  },
};

export default defineConfig({
  vite: { plugins: [stillsWriter] },
  site: SITE,
  output: 'static',
  // Use case pages and legal pages load before the click (hover or in view), so navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'en',
    // English at /, German at /de/ (src/pages/de re-uses the English page files; copy lives in site.ts and site.de.ts).
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Photos: responsive WebP copies instead of the multi-megabyte originals (src/integrations/images.mjs).
    spindImages(),
    // Scripts: modulepreload in <head>, three.js included on pages with a 3D scene (src/integrations/preload-modules.mjs).
    preloadModules(),
    sitemap({
      filter: (page) => !page.includes('/og') && !page.includes('/lab/'), // /lab/: unlinked preview pages
      i18n: { defaultLocale: 'en', locales: { en: 'en-GB', de: 'de-DE' } },
    }),
  ],
});
