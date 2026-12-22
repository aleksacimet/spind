/**
 * Drawer wall (components/DrawerWall.astro): the tiles play a sliding puzzle while the wall is on screen.
 *
 * One beat every BEAT ms:
 *  - step: a few tiles slide into the empty bay next to them (the swap);
 *  - shift (every third beat): the top and bottom rows run past each other like conveyors, the row with the screen
 *    holds still. Tiles that leave behind one rail come back in behind the other with a new face.
 * On a shift the hero's changing word ([data-wall-word] in the same [data-wall-hero]) moves on too, so the wall
 * re-arranges whenever the situation in the headline changes.
 *
 * Positions are two numbers per tile (--c, --r, in bays from the wall's centre); CSS turns them into a transform
 * and slides between them, so the wall follows the grid at every width without any measuring here.
 * Reduced motion: the wall stays as drawn; only the word changes, with a plain fade.
 */

const RESERVE = 2; // hidden bays behind each rail
const BEAT = 1150;
const SHIFT_EVERY = 3;
const SLIDE = 640;
const SHIFT = 1050;

type Tile = { el: HTMLElement; r: number; c: number; r0: number; c0: number; face0: string; html0: string; from: string };

const key = (r: number, c: number) => `${r},${c}`;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function wall(root: HTMLElement) {
  const rows = Number(root.dataset.rows) || 3;
  const mid = Math.floor(rows / 2);
  const tiles: Tile[] = [...root.querySelectorAll<HTMLElement>('.dw-tile:not(.dw-screen)')].map((el) => {
    const r = Number(el.style.getPropertyValue('--r'));
    const c = Number(el.style.getPropertyValue('--c'));
    return { el, r, c, r0: r, c0: c, face0: el.dataset.face ?? '', html0: el.innerHTML, from: '' };
  });
  // New faces are drawn from the arrangement as designed, so the mix of white fronts, blues and the one yellow holds.
  const faces = tiles.map((t) => [t.face0, t.html0] as const);

  let half = 0; // bays from the centre line to the end of the reserve
  let vis = 0; // bays from the centre line to the rail
  let live: Tile[] = [];
  const grid = new Map<string, Tile>();
  const fixed = new Set([key(mid, -1), key(mid, 0)]); // the screen
  let flip = 1;

  /** Put a tile on its bay. `jump` moves it there without sliding. */
  const place = (t: Tile, jump = false, dur = SLIDE, delay = 0) => {
    const s = t.el.style;
    if (jump) t.el.classList.add('no-anim');
    s.setProperty('--dw-dur', `${dur}ms`);
    s.setProperty('--dw-delay', `${delay}ms`);
    s.setProperty('--c', String(t.c));
    s.setProperty('--r', String(t.r));
    if (jump) {
      void t.el.offsetWidth;
      t.el.classList.remove('no-anim');
    }
  };

  /** Back to the drawn arrangement, cut to the columns this width uses. */
  const layout = () => {
    const cols = parseInt(getComputedStyle(root).getPropertyValue('--cols'), 10) || 12;
    vis = cols / 2;
    half = vis + RESERVE;
    grid.clear();
    live = [];
    for (const t of tiles) {
      t.r = t.r0;
      t.c = t.c0;
      t.from = '';
      if (t.el.dataset.face !== t.face0) {
        t.el.dataset.face = t.face0;
        t.el.innerHTML = t.html0;
      }
      const on = t.c >= -half && t.c < half;
      t.el.hidden = !on;
      // Only tiles that have moved jump back (on the first run none has, so the entrance plays undisturbed).
      const s = t.el.style;
      if (Number(s.getPropertyValue('--c')) !== t.c || Number(s.getPropertyValue('--r')) !== t.r) place(t, true);
      if (on) {
        live.push(t);
        grid.set(key(t.r, t.c), t);
      }
    }
  };

  const visible = (c: number) => c >= -vis && c < vis;

  /** A few tiles slide into the empty bay next to them. */
  const step = () => {
    const empty: [number, number][] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = -half; c < half; c++) if (!grid.has(key(r, c)) && !fixed.has(key(r, c))) empty.push([r, c]);
    }
    shuffle(empty).sort((a, b) => Number(visible(b[1])) - Number(visible(a[1]))); // bays in view first
    const want = 3 + Math.floor(Math.random() * 3);
    const busy = new Set<string>();
    let moved = 0;
    for (const [r, c] of empty) {
      if (moved >= want) break;
      const to = key(r, c);
      if (busy.has(to)) continue;
      // Sideways twice as likely as up or down: drawers run on rails.
      const around = [[r, c - 1], [r, c + 1], [r, c - 1], [r, c + 1], [r - 1, c], [r + 1, c]]
        .map(([nr, nc]) => grid.get(key(nr, nc)))
        .filter((t): t is Tile => !!t && !busy.has(key(t.r, t.c)));
      const fresh = around.filter((t) => t.from !== to); // not straight back where it came from
      const t = pick(fresh.length ? fresh : around);
      if (!t) continue;
      const was = key(t.r, t.c);
      grid.delete(was);
      t.from = was;
      t.r = r;
      t.c = c;
      grid.set(to, t);
      busy.add(was).add(to);
      place(t, false, SLIDE, moved * 70);
      moved++;
    }
  };

  /** Top and bottom rows run past each other; what leaves behind one rail returns behind the other. */
  const shift = () => {
    flip = -flip;
    const span = half * 2;
    let n = 0;
    for (let r = 0; r < rows; r++) {
      if (r === mid) continue;
      const dir = (r < mid ? 1 : -1) * flip;
      const by = (Math.random() < 0.45 ? 2 : 1) * dir;
      const row = live.filter((t) => t.r === r);
      row.forEach((t) => grid.delete(key(t.r, t.c)));
      for (const t of row) {
        let c = t.c + by;
        if (c >= half || c < -half) {
          // Behind the rail: jump to the far side (still out of sight), take a new face, slide in from there.
          c -= Math.sign(by) * span;
          t.c = c - by;
          const [face, html] = pick(faces);
          t.el.dataset.face = face;
          t.el.innerHTML = html;
          place(t, true);
        }
        t.c = c;
        t.from = '';
        grid.set(key(r, c), t);
        place(t, false, SHIFT, n * 90);
      }
      n++;
    }
  };

  layout();
  return { root, step, shift, layout };
}

/* ---------- The changing word in the headline ---------- */
function word(el: HTMLElement, reduce: boolean) {
  const words: string[] = JSON.parse(el.dataset.wallWord || '[]');
  let i = 0;
  const chars = (text: string) =>
    [...text].map((ch) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch;
      return s;
    });
  if (words.length) el.replaceChildren(...chars(words[0]));

  const next = () => {
    if (words.length < 2) return;
    i = (i + 1) % words.length;
    const text = words[i];
    if (reduce) {
      // No movement: the words fade out and the next ones fade in.
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
      el.style.opacity = '0';
      window.setTimeout(() => {
        el.replaceChildren(...chars(text));
        el.style.opacity = '';
        const fade = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
        window.setTimeout(() => fade.cancel(), 400); // never leave the words hidden if no frame was painted meanwhile
      }, 200);
      return;
    }
    // Letters leave upward one after another, the new ones rise into their place.
    const old = [...el.children] as HTMLElement[];
    old.forEach((ch, k) =>
      ch.animate(
        [{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: 'translateY(-0.28em)', filter: 'blur(6px)' }],
        { duration: 240, delay: k * 12, easing: 'cubic-bezier(0.5, 0, 1, 1)', fill: 'forwards' },
      ),
    );
    // On a timer, not on the animations' end: the word must still change if the page is not being painted.
    window.setTimeout(() => {
      const fresh = chars(text);
      el.replaceChildren(...fresh);
      fresh.forEach((ch, k) =>
        ch.animate(
          [{ opacity: 0, transform: 'translateY(0.36em)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
          { duration: 620, delay: k * 22, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
        ),
      );
    }, 240 + old.length * 12);
  };
  return { next };
}

export function initDrawerWalls() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-drawer-wall]').forEach((root) => {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    const w = wall(root);
    const wordEl = root.closest('[data-wall-hero]')?.querySelector<HTMLElement>('[data-wall-word]');
    const rotor = wordEl ? word(wordEl, reduce) : null;

    // The columns in use change at the grid's breakpoints: start again from the drawn arrangement.
    ['(min-width: 640px)', '(min-width: 960px)'].forEach((q) => window.matchMedia(q).addEventListener('change', () => w.layout()));

    let id = 0;
    let beat = 0;
    let onScreen = false;
    const tick = () => {
      if (document.hidden) return;
      beat++;
      if (beat % SHIFT_EVERY === 0) {
        rotor?.next();
        if (!reduce) w.shift();
      } else if (!reduce) w.step();
    };
    const run = () => {
      window.clearInterval(id);
      window.clearTimeout(id);
      if (!onScreen) return;
      // The first beat waits for the entrance to finish.
      id = window.setTimeout(() => {
        tick();
        id = window.setInterval(tick, BEAT);
      }, beat ? 300 : 1900);
    };
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }, { threshold: 0.2 }).observe(root);
  });
}
