/**
 * Small helpers for the card showcases (the loops themselves are CSS, see scripts/showcase.ts and global.css):
 * instant (change something with transitions off), replay (restart a CSS animation), the odometer for clocks and
 * counters (.odo) and the line swap (.swap-line). Their base styles live in global.css.
 */

/** Run fn with every transition in root switched off, so the change lands at once. */
export function instant(root: HTMLElement, fn: () => void) {
  root.classList.add('no-anim');
  fn();
  void root.offsetWidth;
  root.classList.remove('no-anim');
}

/** Restart a CSS animation that a class starts (remove, reflow, add). */
export function replay(el: Element, cls: string) {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

/* ---------- Odometer (.odo): digits spin upward through the numbers in between to the next value ---------- */
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const cell = (c: string) => `<span class="od"><span><i>${c === ' ' ? '&nbsp;' : c}</i></span></span>`;
/** Set the text at once. */
export function setOdo(el: HTMLElement, text: string) {
  el.classList.add('odo');
  el.innerHTML = [...text].map(cell).join('');
  el.dataset.text = text;
}
/** Spin to new text of the same length: each changed digit runs up through the numbers, one after another (gap). */
export function spinTo(el: HTMLElement, text: string, ms = 900, gap = 70) {
  const prev = el.dataset.text ?? el.textContent ?? '';
  if (!el.querySelector('.od') || prev.length !== text.length) { setOdo(el, text); return; }
  const slots = [...el.children] as HTMLElement[];
  [...text].forEach((c, i) => {
    const from = prev[i];
    if (from === c) return;
    const strip = slots[i].firstElementChild as HTMLElement;
    const seq = [from];
    if (/\d/.test(from) && /\d/.test(c)) {
      let d = Number(from);
      do { d = (d + 1) % 10; seq.push(String(d)); } while (String(d) !== c);
    } else seq.push(c);
    strip.getAnimations().forEach((a) => a.cancel());
    strip.innerHTML = seq.map((x) => `<i>${x}</i>`).join('');
    const n = seq.length - 1;
    const anim = strip.animate(
      [{ transform: 'translateY(0)' }, { transform: `translateY(${(-100 * n) / (n + 1)}%)` }],
      { duration: ms, delay: i * gap, easing: EASE_OUT, fill: 'both' },
    );
    anim.onfinish = () => { strip.innerHTML = `<i>${c}</i>`; anim.cancel(); };
  });
  el.dataset.text = text;
}

/* ---------- One line replaced by the next (.swap-line): the old one leaves upward, the new one comes in from below ---------- */
export function swapLine(el: HTMLElement, text: string, ms = 520) {
  const cur = el.lastElementChild as HTMLElement | null;
  if (!cur || !el.classList.contains('swap-line')) {
    el.classList.add('swap-line');
    el.innerHTML = '<span></span>';
    (el.firstElementChild as HTMLElement).textContent = text;
    return;
  }
  if (cur.textContent === text) return;
  const next = document.createElement('span');
  next.textContent = text;
  el.append(next);
  const o: KeyframeAnimationOptions = { duration: ms, easing: EASE_OUT, fill: 'both' };
  cur.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], o).onfinish = () => cur.remove();
  next.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], o);
}
