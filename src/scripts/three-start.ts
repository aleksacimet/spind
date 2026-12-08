/**
 * Start-up helpers for the 3D scenes (hero-locker.ts, hero-device.ts), so building a scene never holds up the page
 * and its first frame comes as early as it can:
 * - afterPaint: wait until the page has painted once, so the hero text shows before the 3D work starts.
 * - breathe: give the browser a turn between heavy steps (no single long task that blocks taps and scrolling).
 * - shadersReady: compile every shader before the first frame, in parallel where the browser can
 *   (KHR_parallel_shader_compile), instead of stalling inside the first render.
 * - warmUp: the same for materials first used later (on hover), while the browser is idle.
 * Nothing here changes what is drawn.
 */
import type { Camera, Object3D, Scene, WebGLRenderer } from 'three';

export function afterPaint(): Promise<void> {
  return new Promise((resolve) => {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        resolve();
      }
    };
    requestAnimationFrame(() => setTimeout(go, 0));
    setTimeout(go, 120); // a hidden tab paints nothing: go on anyway
  });
}

export function breathe(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  return s?.yield ? s.yield() : new Promise((r) => setTimeout(r, 0));
}

/** Resolves once the scene's shaders are compiled (or after 4 s, e.g. if the WebGL context is lost meanwhile). */
export function shadersReady(renderer: WebGLRenderer, scene: Object3D, camera: Camera, target?: Scene): Promise<void> {
  return Promise.race([
    renderer.compileAsync(scene, camera, target ?? null).then(() => {}, () => {}),
    new Promise<void>((r) => setTimeout(r, 4000)),
  ]);
}

/** Compiles the shaders of objects that join the scene later, when the browser is idle. */
export function warmUp(renderer: WebGLRenderer, objects: Object3D, camera: Camera, scene: Scene) {
  const idle = (window as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  const run = () => void shadersReady(renderer, objects, camera, scene);
  if (idle) idle(run, { timeout: 2000 });
  else setTimeout(run, 300);
}
