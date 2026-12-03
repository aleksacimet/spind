/**
 * Integrations "Every partner can work with SPIND": each level's illustration plays a short story in a loop
 * (see sections/IntgLevels.astro for the stories; engine, visibility rules and fallbacks in stories.ts).
 */
import { type Story, fadeToFirst, playStories, replay, roll, setRoll } from './stories';

/* ---------- Level 1: Badge, QR and PIN in turn, each opens its drawer ---------- */
function access(root: HTMLElement): Story {
  const keys = [...root.querySelectorAll<HTMLElement>('[data-key]')];
  const drawers = [...root.querySelectorAll<HTMLElement>('[data-drw]')];
  const num = root.querySelector<HTMLElement>('[data-open-n]')!;
  const use = (k: number) => {
    keys.forEach((el, i) => el.classList.toggle('is-on', i === k));
    drawers.forEach((d) => d.classList.remove('is-open'));
    root.classList.remove('is-opened');
    root.classList.toggle('is-flow', k >= 0);
    if (k >= 0) replay(keys[k], 'is-play');
  };
  const open = (k: number) => {
    const d = Number(keys[k].dataset.dr);
    drawers[d]?.classList.add('is-open');
    const n = String(d + 1).padStart(2, '0');
    if (root.classList.contains('is-seen')) roll(num, n); else setRoll(num, n);
    root.classList.add('is-opened', 'is-seen');
    root.classList.remove('is-flow');
  };
  return {
    first() {
      use(-1);
      keys.forEach((el) => el.classList.remove('is-play'));
      root.classList.remove('is-seen');
    },
    // A cycle: the next round starts by switching to the first key, so no fade is needed between rounds.
    loop(at, fresh) {
      let t = fresh ? 300 : 0;
      keys.forEach((_, k) => {
        at(t, () => use(k));
        at(t + 1000, () => open(k));
        t += 2300;
      });
      return t + 900;
    },
  };
}

/* ---------- Level 2: the partner's request feed ---------- */
function lissa(root: HTMLElement): Story {
  const rows = [...root.querySelectorAll<HTMLElement>('[data-row]')]; // oldest first
  const visible = Math.round((root.querySelector<HTMLElement>('.v-feed')?.clientHeight ?? 114) / 38) || 3;
  const base = rows.length - 2; // rows shown at the start; the last two arrive during the round
  /** added: how many of the last two have arrived; done: which rows show Done. */
  const set = (added: number, done: Set<number>) => {
    const shown = rows.slice(0, base + added).reverse(); // newest on top
    rows.forEach((r, k) => {
      const slot = shown.indexOf(r);
      r.classList.toggle('is-in', slot >= 0);
      r.style.setProperty('--slot', String(Math.max(slot, 0)));
      r.classList.toggle('is-off', slot >= visible);
      r.classList.toggle('is-done', done.has(k));
    });
  };
  const arrive = (row: HTMLElement) => {
    row.classList.add('is-new');
    window.setTimeout(() => row.classList.remove('is-new'), 700);
  };
  const doneAt = (...ks: number[]) => new Set([0, ...ks]);
  return {
    first() { set(0, doneAt()); },
    loop(at, fresh) {
      const t = fresh ? 500 : fadeToFirst(root, at, this);
      at(t, () => { set(1, doneAt()); arrive(rows[base]); });
      at(t + 1400, () => set(1, doneAt(base - 1)));
      at(t + 2800, () => { set(2, doneAt(base - 1)); arrive(rows[base + 1]); });
      at(t + 4200, () => set(2, doneAt(base - 1, base)));
      return t + 7800;
    },
  };
}

/* ---------- Level 3: REST API down, webhook back up ---------- */
function api(root: HTMLElement): Story {
  const labR = root.querySelector<HTMLElement>('[data-lab-r]')!;
  const labW = root.querySelector<HTMLElement>('[data-lab-w]')!;
  const lineR = root.querySelector<HTMLElement>('[data-line-r]')!;
  const lineW = root.querySelector<HTMLElement>('[data-line-w]')!;
  const badgeA = root.querySelector<HTMLElement>('[data-badge-a]')!;
  const badgeP = root.querySelector<HTMLElement>('[data-badge-p]')!;
  return {
    first() {
      [badgeA, badgeP].forEach((b) => b.classList.remove('is-new', 'is-ok'));
      [labR, labW].forEach((l) => l.classList.remove('is-on'));
      [lineR, lineW].forEach((l) => l.classList.remove('is-go'));
    },
    loop(at, fresh) {
      const t = fresh ? 400 : fadeToFirst(root, at, this);
      at(t, () => { labR.classList.add('is-on'); replay(lineR, 'is-go'); });
      at(t + 1000, () => { labR.classList.remove('is-on'); badgeA.classList.add('is-new'); });
      at(t + 2000, () => { badgeA.classList.remove('is-new'); badgeA.classList.add('is-ok'); });
      at(t + 2500, () => { labW.classList.add('is-on'); replay(lineW, 'is-go'); });
      at(t + 3500, () => { labW.classList.remove('is-on'); badgeP.classList.add('is-ok'); });
      return t + 7000;
    },
  };
}

const STORIES: Record<string, (root: HTMLElement) => Story> = { access, lissa, api };

export function initLevelStories() {
  playStories(
    [...document.querySelectorAll<HTMLElement>('[data-lv]')],
    (root) => STORIES[root.dataset.lv ?? '']?.(root) ?? null,
    (root) => root.closest<HTMLElement>('.lv-card') ?? root,
  );
}
