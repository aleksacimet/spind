// @ts-check
/**
 * Earlier scripts. After `astro build`, every page gets <link rel="modulepreload"> tags in its <head> for:
 * - its own module scripts (the site script sits at the end of a long page, so the browser would find it last);
 * - on pages with a 3D locker or 3D device scene, the scene code and three.js. main.ts loads them with import()
 *   only once it runs, which costs one more round trip before the download even starts; preloaded, three.js
 *   downloads alongside the page.
 * Preloading only fetches and compiles; the scripts still run where and when they did.
 */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Dynamic-import entries (src/scripts/<name>.ts) to preload on pages that have the marker attribute. */
const SCENES = [
  { marker: 'data-locker-3d', chunk: 'hero-locker' },
  { marker: 'data-device-3d', chunk: 'hero-device' },
];

async function walk(/** @type {string} */ dir) {
  /** @type {string[]} */
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

/** @returns {import('astro').AstroIntegration} */
export default function preloadModules() {
  let base = '/';
  let assets = '_astro';
  return {
    name: 'spind-preload-modules',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : `${config.base}/`;
        assets = config.build.assets;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const chunkDir = join(out, assets);
        const files = await readdir(chunkDir).catch(() => /** @type {string[]} */ ([]));
        const prefix = `${base}${assets}/`;

        /** A chunk and every chunk it imports statically (not its import() calls). */
        const deps = new Map();
        async function withDeps(/** @type {string} */ file, seen = new Set()) {
          if (seen.has(file) || !files.includes(file)) return seen;
          seen.add(file);
          if (!deps.has(file)) {
            const src = await readFile(join(chunkDir, file), 'utf8');
            deps.set(file, [...src.matchAll(/(?:^|[;}\s])(?:import|export)\s*(?:[^'"();]*?\bfrom\s*)?["']\.\/([\w.-]+\.js)["']/g)].map((m) => m[1]));
          }
          for (const d of deps.get(file)) await withDeps(d, seen);
          return seen;
        }

        /** @type {Map<string, string[]>} */
        const sceneChunks = new Map();
        for (const s of SCENES) {
          const entry = files.find((f) => f.startsWith(`${s.chunk}.`) && f.endsWith('.js'));
          if (!entry) logger.warn(`no ${s.chunk} chunk found, its pages get no preload`);
          sceneChunks.set(s.marker, entry ? [...(await withDeps(entry))] : []);
        }

        let pages = 0;
        for (const f of (await walk(out)).filter((f) => f.endsWith('.html'))) {
          const html = await readFile(f, 'utf8');
          const head = html.indexOf('</head>');
          if (head < 0) continue;
          /** @type {Set<string>} */
          const hrefs = new Set();
          // The page's own module scripts, in page order.
          for (const m of html.matchAll(/<script type="module" src="([^"]+)"/g)) {
            if (m[1].startsWith(prefix)) {
              for (const d of await withDeps(m[1].slice(prefix.length))) hrefs.add(prefix + d);
            }
          }
          for (const s of SCENES) {
            if (html.includes(` ${s.marker}`)) for (const c of sceneChunks.get(s.marker) ?? []) hrefs.add(prefix + c);
          }
          if (!hrefs.size) continue;
          const links = [...hrefs]
            .filter((h) => !html.includes(`rel="modulepreload" href="${h}"`))
            .map((h) => `<link rel="modulepreload" href="${h}">`)
            .join('');
          // Right after the font preloads (fonts first: they paint the hero title), else at the end of <head>.
          const fontPreloads = [...html.slice(0, head).matchAll(/<link rel="preload"[^>]*>/g)];
          const last = fontPreloads.at(-1);
          const at = last?.index !== undefined ? last.index + last[0].length : head;
          await writeFile(f, html.slice(0, at) + links + html.slice(at));
          pages++;
        }
        logger.info(`modulepreload links added to ${pages} pages`);
      },
    },
  };
}
