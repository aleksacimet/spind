/**
 * Story loops: small animated snapshots inside cards (home "The problem", Integrations partner levels).
 *
 * A story's server markup is its last frame, so without JS or with reduced motion nothing here runs and every card
 * shows the whole point. With motion allowed, each snapshot is set to its first frame, starts once its card is half on
 * screen (cards that come into view together start one after another, so the eye travels across them), stops when the
 * card leaves the screen or the tab is hidden, and comes back with a short fade to the first frame.
 *
 * Stories only switch classes and text; the motion itself is CSS transitions in each component. Shared helper classes
 * (.no-anim, .st-fade, .roll) live in global.css.
 */

export type At = (ms: number, fn: () => void) => void;
export interface Story {
  /** Jump to the first frame, no transitions. */
  first(): void;
  /** Schedule one round. fresh: the snapshot already shows the first frame. Returns the round's length in ms. */
  loop(at: At, fresh: boolean): number;
}

const FADE = 320; // between rounds: fade out, jump to the first frame, fade in

/** Run fn with every transition in root switched off, so the change lands at once. */
export function instant(root: HTMLElement, fn: () => void) {
  root.classList.add('no-anim');
  fn();
  void root.offsetWidth;
  root.classList.remove('no-anim');
}

/** Fade the parts marked .st-fade out, jump to the first frame, fade back in. Returns when the next step can start. */
export function fadeToFirst(root: HTMLElement, at: At, story: Story): number {
  at(0, () => root.classList.add('is-fading'));
  at(FADE, () => instant(root, () => story.first()));
  at(FADE + 60, () => root.classList.remove('is-fading'));
  return FADE + 400;
}

/** Restart a CSS animation that a class starts (remove, reflow, add). */
export function replay(el: Element, cls: string) {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

/* ---------- Rolling characters (.roll): each changed character slides up and out, the new one comes in ---------- */
const chars = (text: string) => [...text].map((c) => `<span class="ch"><span>${c === ' ' ? '&nbsp;' : c}</span></span>`).join('');
/** Set the text at once. */
export function setRoll(el: HTMLElement, text: string) {
  el.innerHTML = chars(text);
  el.dataset.text = text;
}
/** Roll to new text. */
export function roll(el: HTMLElement, text: string, ms = 260) {
  if (!el.querySelector('.ch')) setRoll(el, el.textContent ?? '');
  const slots = [...el.children] as HTMLElement[];
  if (slots.length !== text.length) { setRoll(el, text); return; }
  el.style.setProperty('--roll', `${ms}ms`);
  const prev = el.dataset.text ?? '';
  [...text].forEach((c, i) => {
    if (prev[i] === c) return;
    const slot = slots[i];
    const cur = slot.lastElementChild as HTMLElement;
    const next = document.createElement('span');
    next.className = 'in';
    next.innerHTML = c === ' ' ? '&nbsp;' : c;
    cur.className = 'out';
    slot.append(next);
    window.setTimeout(() => cur.remove(), ms);
  });
  el.dataset.text = text;
}

/**
 * Play every root that has a story. cardOf: the element whose visibility starts and stops it (usually the card).
 */
export function playStories(roots: HTMLElement[], make: (root: HTMLElement) => Story | null, cardOf: (root: HTMLElement) => HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const players = roots.flatMap((root) => {
    const story = make(root);
    if (!story) return [];
    instant(root, () => story.first());
    let timers: number[] = [];
    let running = false;
    let fresh = true;
    const at: At = (ms, fn) => { timers.push(window.setTimeout(fn, ms)); };
    const round = () => {
      timers = [];
      const len = story.loop(at, fresh);
      fresh = false;
      at(len, round);
    };
    return [{
      card: cardOf(root),
      onScreen: false,
      start(delay: number) {
        if (running) return;
        running = true;
        at(delay, round);
      },
      stop() {
        if (!running) return;
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
        running = false;
        fresh = false; // when it comes back: fade to the first frame
      },
    }];
  });
  if (!players.length) return;

  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries
      .map((e) => ({ e, i: players.findIndex((p) => p.card === e.target) }))
      .filter(({ i }) => i >= 0)
      .sort((a, b) => a.i - b.i)
      .forEach(({ e, i }) => {
        const p = players[i];
        if (e.intersectionRatio >= 0.5) {
          p.onScreen = true;
          if (!document.hidden) p.start(350 + n++ * 550);
        } else if (!e.isIntersecting) {
          p.onScreen = false;
          p.stop();
        }
      });
  }, { threshold: [0, 0.5] });
  players.forEach((p) => io.observe(p.card));

  document.addEventListener('visibilitychange', () => {
    let n = 0;
    players.forEach((p) => {
      if (document.hidden) p.stop();
      else if (p.onScreen) p.start(350 + n++ * 550);
    });
  });
}
