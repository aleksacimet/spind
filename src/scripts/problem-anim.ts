/**
 * Home "The problem": the simple showcases (sections/Problem.astro) move only while their stage is on screen.
 * The stream and the office/home swap are CSS animations that run while the stage has .is-live; the sites and the
 * clock also tick here (a site lights up with a request, the clock rolls a minute on). Reduced motion: nothing runs,
 * every showcase stays a still picture.
 */
import { roll } from './stories';

type Ticker = { every: number; tick: () => void };
const pad = (n: number) => String(n).padStart(2, '0');

const TICKERS: Record<string, (root: HTMLElement) => Ticker | null> = {
  sites(root) {
    const sites = [...root.querySelectorAll<HTMLElement>('[data-site]')];
    return {
      every: 700,
      tick() {
        const free = sites.filter((s) => !s.classList.contains('is-ping') && !s.classList.contains('is-req'));
        const s = free[Math.floor(Math.random() * free.length)];
        if (!s) return;
        s.classList.add('is-ping');
        window.setTimeout(() => s.classList.remove('is-ping'), 2200);
      },
    };
  },
  clock(root) {
    const el = root.querySelector<HTMLElement>('[data-clock]');
    if (!el) return null;
    const [h, m0] = (el.textContent ?? '06:12').split(':').map(Number);
    let m = m0;
    return {
      every: 1200,
      tick() {
        m = m >= m0 + 17 ? m0 : m + 1; // 06:12 … 06:29, then again
        roll(el, `${pad(h)}:${pad(m)}`);
      },
    };
  },
};

export function initProblemShowcases() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-show]').forEach((root) => {
    const stage = root.closest<HTMLElement>('.pb-vis') ?? root;
    const ticker = TICKERS[root.dataset.show ?? '']?.(root) ?? null;
    let id = 0;
    const live = (on: boolean) => {
      stage.classList.toggle('is-live', on);
      window.clearInterval(id);
      if (on && ticker) id = window.setInterval(() => { if (!document.hidden) ticker.tick(); }, ticker.every);
    };
    new IntersectionObserver(([e]) => live(e.isIntersecting), { threshold: 0.25 }).observe(stage);
  });
}
