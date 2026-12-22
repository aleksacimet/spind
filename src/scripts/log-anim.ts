/**
 * Activity log card (components/LogCard.astro): when a card comes on screen its entries are logged one after
 * another. The blue "newest entry" bar (.log-hl) is placed over the row that just arrived and steps down the list;
 * the green dot pings with every entry. Plays once per card; afterwards .is-seq is removed and the card is exactly
 * its markup again (the last row blue), so nothing needs to follow a resize.
 * Reduced motion or no IntersectionObserver: nothing runs, the card shows the finished log.
 */
import { reducedMotion } from './showcase';
import { instant, replay } from './stories';

const FIRST = 350; // ms after the card comes on screen
const STEP = 900;  // ms from one entry to the next

export function initLogCards() {
  if (reducedMotion() || !('IntersectionObserver' in window)) return;
  document.querySelectorAll<HTMLElement>('.log-card:not([data-log-ready])').forEach((card) => {
    card.dataset.logReady = '';
    const rows = [...card.querySelectorAll<HTMLElement>('.log-row')];
    const bar = card.querySelector<HTMLElement>('.log-hl');
    const dot = card.querySelector<HTMLElement>('.log-dot');
    if (rows.length < 2 || !bar) return;
    const place = (row: HTMLElement) => {
      bar.style.transform = `translateY(${row.offsetTop}px)`;
      bar.style.height = `${row.offsetHeight}px`;
    };
    const log = (k: number) => {
      const row = rows[k];
      if (k === 0) instant(bar, () => place(row)); else place(row);
      bar.classList.add('is-on');
      rows.forEach((r, j) => r.classList.toggle('is-now', j === k));
      row.classList.add('is-in');
      if (dot) replay(dot, 'is-ping');
    };
    // First frame: an empty log.
    card.classList.add('is-seq');
    rows.forEach((r) => r.classList.remove('is-now'));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      rows.forEach((_, k) => window.setTimeout(() => log(k), FIRST + k * STEP));
      // Done: back to the plain markup (same picture, the last row is the blue one).
      window.setTimeout(() => {
        card.classList.remove('is-seq');
        bar.classList.remove('is-on');
        rows.forEach((r) => r.classList.remove('is-in'));
      }, FIRST + (rows.length - 1) * STEP + 900);
    }, { threshold: 0.4 });
    io.observe(card);
  });
}
