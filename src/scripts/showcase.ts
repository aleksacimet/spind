/**
 * Showcase loops: card visuals whose motion is CSS animation (home "The problem", Integrations levels and map, the
 * home integrations network). The markup and base CSS are the still frame, so without JS or with reduced motion
 * every stage shows a finished picture. With motion allowed, a stage gets .is-run the first time it comes on screen
 * (that attaches its animations) and .is-live while it is on screen (global.css pauses everything inside a stage
 * that is not live), so loops never run off screen and all parts of one loop stay in step.
 */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** onLive: called each time the stage comes on or goes off screen (for stages that also tick in JS). */
export function liveStages(stages: HTMLElement[], onLive?: (stage: HTMLElement, on: boolean) => void) {
  if (reducedMotion() || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const stage = e.target as HTMLElement;
    const on = e.isIntersecting;
    if (on) stage.classList.add('is-run');
    if (stage.classList.contains('is-live') === on) return;
    stage.classList.toggle('is-live', on);
    onLive?.(stage, on);
  }), { threshold: 0.25 });
  stages.forEach((s) => io.observe(s));
}

/** Every [data-stage] on the page that has no JS part of its own. */
export function initStages() {
  liveStages([...document.querySelectorAll<HTMLElement>('[data-stage]:not([data-stage="js"])')]);
}
