// @ts-check
/**
 * Responsive photos. The photos in public/ are large originals (the set-b ones are about 2400 px wide and 1.4-2.7 MB),
 * far more than any slot on the site shows. Wherever a photo is shown, responsive() gives the <img> a srcset of WebP
 * copies at a few widths, so the browser downloads only the size it draws (same picture, same crop: the copies are
 * the original scaled down, never up). The originals stay untouched in public/.
 *
 * Copies are made with sharp: on request in `astro dev` (middleware), and after `astro build` for every copy a built
 * page links to (astro:build:done). Without sharp, or for a file it can't read, the original is used as before.
 * Copy URL: /_img/<public path>.<width>w.<hash>.webp. The hash follows the original's bytes and the encoder settings,
 * so a replaced photo gets new URLs and the copies can be cached for a year (public/staticwebapp.config.json).
 * Encoded copies are kept in node_modules/.cache/spind-img, so repeat builds only encode new photos.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');
const CACHE = join(ROOT, 'node_modules', '.cache', 'spind-img');
const PREFIX = '/_img/';
/** Widths offered by default, in px. The largest covers the widest slot (about 800 CSS px) on a 2x screen. */
export const WIDTHS = [400, 640, 800, 960, 1280, 1600, 1920];
const QUALITY = 85;
/** Part of the hash: change it when the encoder settings change, so cached copies are made again. */
const SETTINGS = `webp-q${QUALITY}-smart-v1`;
const URL_RE = /^\/_img\/(.+)\.(\d+)w\.([0-9a-f]{10})\.webp$/;
const RASTER = /\.(jpe?g|png|webp)$/i;

/** @type {any} */
let sharpLib;
async function loadSharp() {
  if (sharpLib === undefined) sharpLib = await import('sharp').then((m) => m.default).catch(() => null);
  return sharpLib;
}

/** @type {Map<string, { width: number; hash: string }>} */
const infoCache = new Map();
/** Width and content hash of a public file, or null when it can't be read. */
async function info(/** @type {string} */ path) {
  const file = join(PUBLIC, path);
  const s = await stat(file).catch(() => null);
  if (!s?.isFile()) return null;
  const key = `${path}:${s.size}:${s.mtimeMs}`;
  let i = infoCache.get(key);
  if (!i) {
    const sharp = await loadSharp();
    if (!sharp) return null;
    const buf = await readFile(file);
    const meta = await sharp(buf).metadata().catch(() => null);
    if (!meta?.width || !meta.height) return null;
    // EXIF orientations 5-8 turn the picture a quarter: its shown width is the stored height.
    const width = (meta.orientation ?? 1) >= 5 ? meta.height : meta.width;
    i = { width, hash: createHash('sha1').update(buf).update(SETTINGS).digest('hex').slice(0, 10) };
    infoCache.set(key, i);
  }
  return i;
}

const encodePath = (/** @type {string} */ p) => p.split('/').map(encodeURIComponent).join('/');

/**
 * <img> attributes for a photo in public/: src, srcset and sizes of WebP copies no wider than the original.
 * Returns { src: path } alone (the original, as before) when the file can't be read or sharp is missing.
 * @param {string} path public path, e.g. /images/set-b/usecases-onboarding.jpg
 * @param {string} sizes the img sizes attribute: the width the photo is drawn at (with object-fit cover, the drawn
 *   width can be wider than its box)
 * @param {number[]} [widths]
 * @returns {Promise<{ src: string; srcset?: string; sizes?: string }>}
 */
export async function responsive(path, sizes, widths = WIDTHS) {
  const i = path.startsWith('/') && RASTER.test(path) ? await info(path) : null;
  if (!i) return { src: path };
  const ws = widths.filter((w) => w < i.width);
  if (ws.length < widths.length) ws.push(i.width); // the original's own width ends the list
  const url = (/** @type {number} */ w) => `${PREFIX}${encodePath(path.slice(1))}.${w}w.${i.hash}.webp`;
  const fallback = [...ws].reverse().find((w) => w <= 1280) ?? ws[0];
  return { src: url(fallback), srcset: ws.map((w) => `${url(w)} ${w}w`).join(', '), sizes };
}

/** The WebP copy for a /_img/ URL, from the cache or freshly encoded. null when the URL names no public photo. */
async function copyFor(/** @type {string} */ url) {
  const m = URL_RE.exec(url);
  if (!m) return null;
  const [, rel, w, hash] = m;
  const src = resolve(PUBLIC, decodeURIComponent(rel));
  if (!src.startsWith(PUBLIC + sep) || !RASTER.test(src)) return null;
  const cached = join(CACHE, `${hash}-${w}.webp`);
  const hit = await readFile(cached).catch(() => null);
  if (hit) return { buf: hit, fresh: false };
  const sharp = await loadSharp();
  if (!sharp || !(await stat(src).catch(() => null))) return null;
  const buf = await sharp(src)
    .autoOrient()
    .resize({ width: Number(w), withoutEnlargement: true })
    .keepIccProfile()
    .webp({ quality: QUALITY, smartSubsample: true, effort: 5 })
    .toBuffer();
  await mkdir(CACHE, { recursive: true });
  await writeFile(cached, buf);
  return { buf, fresh: true };
}

/** All files under dir (recursive). */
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
export default function spindImages() {
  return {
    name: 'spind-images',
    hooks: {
      // Dev: make each copy when the browser asks for it.
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const path = (req.url ?? '').split('?')[0];
          if (!path.startsWith(PREFIX)) return next();
          try {
            const copy = await copyFor(path);
            if (!copy) return next();
            res.setHeader('Content-Type', 'image/webp');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(copy.buf);
          } catch (e) {
            next(e);
          }
        });
      },
      // Build: write every copy the built pages link to.
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const urls = new Set();
        for (const f of (await walk(out)).filter((f) => f.endsWith('.html'))) {
          for (const m of (await readFile(f, 'utf8')).matchAll(/\/_img\/[^\s"'<>,]+?\.webp/g)) urls.add(m[0]);
        }
        const list = [...urls];
        let fresh = 0;
        let next = 0;
        const worker = async () => {
          while (next < list.length) {
            const url = list[next++];
            const copy = await copyFor(url);
            if (!copy) throw new Error(`spind-images: no source photo for ${url}`);
            if (copy.fresh) fresh++;
            const target = join(out, ...decodeURIComponent(url).split('/').filter(Boolean));
            await mkdir(join(target, '..'), { recursive: true });
            await writeFile(target, copy.buf);
          }
        };
        await Promise.all(Array.from({ length: 4 }, worker));
        logger.info(`${list.length} responsive photo copies written (${fresh} newly encoded)`);
      },
    },
  };
}
