/**
 * Home "The problem": the off-hours clock (sections/Problem.astro). The other three showcases are CSS loops
 * (scripts/showcase.ts). While its stage is on screen the clock moves on to the next moment outside office hours:
 * the day rolls, the digits spin up to the new time and, once they have landed, the "closed" sign shakes its head.
 * Reduced motion: nothing runs, the clock stays a still picture.
 */
import { liveStages } from './showcase';
import { replay, setOdo, spinTo, swapLine } from './stories';

type Moment = { day: string; time: string };

export function initProblemShowcases() {
  document.querySelectorAll<HTMLElement>('[data-show="clock"]').forEach((root) => {
    const stage = root.closest<HTMLElement>('[data-stage]');
    const day = root.querySelector<HTMLElement>('[data-day]');
    const time = root.querySelector<HTMLElement>('[data-clock]');
    const sign = root.querySelector<HTMLElement>('[data-closed]');
    let moments: Moment[] = [];
    try { moments = JSON.parse(root.dataset.moments ?? '[]'); } catch { /* keep the still frame */ }
    if (!stage || !day || !time || moments.length < 2) return;
    let i = 0;
    let timers: number[] = [];
    const next = () => {
      if (document.hidden) return;
      i = (i + 1) % moments.length;
      swapLine(day, moments[i].day);
      spinTo(time, moments[i].time);
      if (sign) timers.push(window.setTimeout(() => replay(sign, 'is-nope'), 1200));
    };
    liveStages([stage], (_, on) => {
      timers.forEach((id) => { window.clearTimeout(id); window.clearInterval(id); });
      timers = [];
      if (!on) return;
      if (!time.classList.contains('odo')) { setOdo(time, moments[0].time); swapLine(day, moments[0].day); }
      timers.push(window.setTimeout(next, 1000), window.setInterval(next, 3000));
    });
  });
}
