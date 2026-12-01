/**
 * Tiny geometry kit for the filled icons in icons.ts (22 x 22 grid). Every helper returns SVG path data.
 *
 * Fill rule: nonzero (the SVG default). Solids wind clockwise and holes ("cut-outs", hole = true) wind the other way,
 * so solids can overlap freely and a hole cuts through the solid it sits in. Rules for drawing with it:
 *  - a hole must lie inside one solid (a hole sticking out of its solid shows up filled outside it);
 *  - holes must not overlap each other (touching edges is fine): build an L-shaped cut from two touching rects.
 */
export type Pt = [number, number];

const n = (v: number) => String(Math.round(v * 100) / 100);
const area = (p: Pt[]) => p.reduce((s, [x, y], i) => { const [x2, y2] = p[(i + 1) % p.length]; return s + x * y2 - x2 * y; }, 0);

/** Join several shapes into one path. */
export const join = (...parts: string[]) => parts.join('');

/** Polygon. */
export function poly(p: Pt[], hole = false): string {
  const solid = area(p) > 0; // positive area = clockwise on screen (y down)
  const pts = solid !== hole ? p : [...p].reverse();
  return `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
}

/** Rectangle (square corners, like everything on the site). */
export const rect = (x: number, y: number, w: number, h: number, hole = false) =>
  poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], hole);

/** Ellipse (disc when rx = ry). */
export function ellipse(cx: number, cy: number, rx: number, ry: number, hole = false): string {
  const s = hole ? 0 : 1;
  return `M${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 ${s} ${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 ${s} ${n(cx - rx)} ${n(cy)}Z`;
}
export const disc = (cx: number, cy: number, r: number, hole = false) => ellipse(cx, cy, r, r, hole);

/** Half ellipse standing on a base line (a person's shoulders). */
export function dome(cx: number, base: number, rx: number, ry: number, hole = false): string {
  return hole
    ? `M${n(cx + rx)} ${n(base)}A${n(rx)} ${n(ry)} 0 0 0 ${n(cx - rx)} ${n(base)}Z`
    : `M${n(cx - rx)} ${n(base)}A${n(rx)} ${n(ry)} 0 0 1 ${n(cx + rx)} ${n(base)}Z`;
}

/** A thick line through points (butt ends, mitred corners; very sharp corners are bevelled). */
export function line(pts: Pt[], w: number, hole = false): string {
  const h = w / 2;
  const dirs = pts.slice(1).map(([x, y], i) => { const dx = x - pts[i][0], dy = y - pts[i][1], l = Math.hypot(dx, dy); return [dx / l, dy / l] as Pt; });
  const nrm = (d: Pt): Pt => [-d[1], d[0]];
  const sideA: Pt[] = [], sideB: Pt[] = [];
  pts.forEach((p, i) => {
    if (i === 0 || i === pts.length - 1) {
      const nn = nrm(dirs[i === 0 ? 0 : i - 1]);
      sideA.push([p[0] + nn[0] * h, p[1] + nn[1] * h]);
      sideB.push([p[0] - nn[0] * h, p[1] - nn[1] * h]);
      return;
    }
    const n1 = nrm(dirs[i - 1]), n2 = nrm(dirs[i]);
    const m: Pt = [n1[0] + n2[0], n1[1] + n2[1]];
    const ml = Math.hypot(m[0], m[1]);
    const mu: Pt = [m[0] / ml, m[1] / ml];
    const k = h / (mu[0] * n1[0] + mu[1] * n1[1]);
    const cross = dirs[i - 1][0] * dirs[i][1] - dirs[i - 1][1] * dirs[i][0];
    const outerIsA = cross < 0;
    const miterA: Pt = [p[0] + mu[0] * k, p[1] + mu[1] * k];
    const miterB: Pt = [p[0] - mu[0] * k, p[1] - mu[1] * k];
    const tooSharp = k > h * 3;
    if (tooSharp && outerIsA) sideA.push([p[0] + n1[0] * h, p[1] + n1[1] * h], [p[0] + n2[0] * h, p[1] + n2[1] * h]);
    else sideA.push(miterA);
    if (tooSharp && !outerIsA) sideB.push([p[0] - n1[0] * h, p[1] - n1[1] * h], [p[0] - n2[0] * h, p[1] - n2[1] * h]);
    else sideB.push(miterB);
  });
  return poly([...sideA, ...sideB.reverse()], hole);
}

/** Thick arc around (cx, cy), angles in degrees, clockwise from 3 o'clock. */
export function arc(cx: number, cy: number, r: number, a0: number, a1: number, w: number, hole = false): string {
  const steps = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 8));
  const at = (rad: number, a: number): Pt => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  const outer: Pt[] = [], inner: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps;
    outer.push(at(r + w / 2, a));
    inner.push(at(r - w / 2, a));
  }
  return poly([...outer, ...inner.reverse()], hole);
}

/** Arrow from a to b: a thick shaft and a triangular head whose tip is at b. */
export function arrow(a: Pt, b: Pt, w: number, len: number, half: number, hole = false): string {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  const u: Pt = [dx / l, dy / l], nn: Pt = [-u[1], u[0]];
  const base: Pt = [b[0] - u[0] * len, b[1] - u[1] * len];
  // Holes must not overlap, so the cut shaft stops exactly at the head; a solid shaft runs a little into it.
  const end: Pt = hole ? base : [base[0] + u[0] * 0.4, base[1] + u[1] * 0.4];
  return join(
    line([a, end], w, hole),
    poly([[base[0] + nn[0] * half, base[1] + nn[1] * half], b, [base[0] - nn[0] * half, base[1] - nn[1] * half]], hole),
  );
}

/** Arc ending in an arrow head (clockwise from a0 to a1, the head points on round the circle). */
export function arcArrow(cx: number, cy: number, r: number, a0: number, a1: number, w: number, len: number, half: number): string {
  const at = (rad: number, a: number): Pt => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  const tipA = a1 + (len / r) * (180 / Math.PI);
  return join(arc(cx, cy, r, a0, a1 + 1, w), poly([at(r + half, a1), at(r, tipA), at(r - half, a1)]));
}
