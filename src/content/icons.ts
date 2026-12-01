/**
 * Filled icons (22 x 22 viewBox), shared by menus, tiles and cards. Same motifs as the Figma "Icon/*" components, drawn
 * as solid shapes: details inside a shape are cut out, lines outside it are solid bars. Built from the helpers in
 * icon-geometry.ts (rules for holes there). Render: <svg viewBox="0 0 22 22"><path d={…} /></svg> with
 * fill: currentColor and no stroke (the global .line-icon class does that).
 */
import { arc, arcArrow, arrow, disc, dome, ellipse, join, line, poly, rect as r } from './icon-geometry';

const B = 1.8; // solid bars
const K = 1.4; // cut-outs

/* ---------- Shared motifs ---------- */
const phone = (x: number, w: number) => join(r(x, 3, w, 16), r(x + w / 2 - 1.5, 15.6, 3, 1.2, true));
const person = (cx = 11) => join(disc(cx, 7.2, 3.5), dome(cx, 19.5, 7, 7.3));
const people = join(disc(6.5, 7.4, 2.8), dome(6.5, 19, 4.3, 6.6), disc(15.5, 7.4, 2.8), dome(15.5, 19, 4.3, 6.6));
const monitor = join(r(3, 3.5, 16, 11), r(10.1, 14.4, B, 3.8), r(7, 18, 8, B));
const globe = join(
  disc(11, 11, 8), ellipse(11, 11, 4.1, 7.9, true), ellipse(11, 11, 2.7, 6.5),
  r(3.2, 10.3, 3.7, K, true), r(8.35, 10.3, 5.3, K, true), r(15.1, 10.3, 3.7, K, true),
);
const truck = join(
  r(1.5, 5, 12, 10), poly([[14.3, 8], [17.4, 8], [20.5, 11.5], [20.5, 15], [14.3, 15]]),
  poly([[15.5, 9.4], [16.9, 9.4], [18.6, 11.6], [15.5, 11.6]], true),
  disc(6, 17.6, 2), disc(16, 17.6, 2),
);
const office = join(
  r(3.5, 3, 9.5, 16), r(13.8, 8, 5, 11), r(2, 18.4, 18, 1.6),
  r(6, 6, 5.5, K, true), r(6, 9.5, 5.5, K, true), r(6, 13, 5.5, K, true),
  r(15.4, 10.8, B, K, true), r(15.4, 14.2, B, K, true),
);
const shieldShape = 'M11 2.5l7 3v5.5c0 4.2-3 7.3-7 8.5-4-1.2-7-4.3-7-8.5V5.5z';
const shield = join(shieldShape, line([[8, 11], [10, 13], [14, 9]], 1.6, true));
const wrench = 'M14.5 3.5a4 4 0 0 0-4.9 5.4L3.5 15l3.5 3.5 6.1-6.1a4 4 0 0 0 5.4-4.9l-2.6 2.6-2.4-.6-.6-2.4z';
const refresh = join(arcArrow(11, 11, 7, 15, 150, 2, 3.4, 2.7), arcArrow(11, 11, 7, 195, 330, 2, 3.4, 2.7));
const finder = (x: number, y: number) => join(r(x, y, 6, 6), r(x + 1.4, y + 1.4, 3.2, 3.2, true), r(x + 2.2, y + 2.2, 1.6, 1.6));
const qr = join(finder(3, 3), finder(13, 3), finder(3, 13), r(13, 13, 2.6, 2.6), r(16.4, 16.4, 2.6, 2.6), r(13, 16.9, 2.1, 2.1));
const stopwatch = join(disc(11, 12.5, 7.5), r(10.3, 8, K, 5.2, true), r(11.7, 11.8, 3.2, K, true), r(8.5, 1.8, 5, B), r(10.2, 3.4, 1.6, 2));
const logDoc = join(r(4.5, 2.5, 13, 17), r(7.5, 6.2, 7, K, true), r(7.5, 9.6, 7, K, true), r(7.5, 13, 4.5, K, true));
const tray = r(3, 13.5, 16, 6);

/** Use cases (menus, use case cards, case studies). */
export const solutionIcons: Record<string, string> = {
  'eou-rollout': join(
    r(3, 4, 16, 10.5), r(1, 16.3, 20, 2),
    arrow([7, 7.6], [15.2, 7.6], K, 2.4, 1.9, true), arrow([15, 11], [6.8, 11], K, 2.4, 1.9, true),
  ),
  'faulty-device-swap': join(phone(3.5, 9), arrow([14.3, 11], [20.6, 11], B, 3.6, 3.6)),
  'temporary-device': join(phone(2.5, 8.5), disc(16.6, 12.6, 4.6), r(15.9, 9.6, K, 3.7, true), r(17.3, 11.9, 2, K, true)),
  'lost-device': join(phone(3, 9), arc(17.4, 8.6, 2.4, 180, 450, B), r(16.5, 10.9, B, 2.6), r(16.5, 14.9, B, B)),
  onboarding: person(),
  offboarding: join(r(3, 3, 9.5, 16), r(9.6, 10.3, 1.5, 1.5, true), arrow([13.8, 11], [20.6, 11], B, 3.6, 3.6)),
  'multi-site': globe,
};

/** Product pages and industries (menus). */
export const productIcons: Record<string, string> = {
  'how-it-works': join(r(3.5, 3.5, 7, 7), r(11.5, 11.5, 7, 7), r(10, 6.1, 5.9, B), r(14.1, 6.1, B, 6)),
  modules: join(r(3, 3.5, 7, 15), r(12, 3.5, 7, 6.5), r(12, 12, 7, 6.5)),
  /* Industries (Case studies menu) */
  'ind-logistics': truck,
  'ind-office': office,
  'ind-campus': join(
    poly([[2.8, 8.8], [8, 5.6], [13.2, 8.8], [13.2, 19], [2.8, 19]]), r(14, 3.5, 5.5, 15.5), r(2, 18.4, 18, 1.6),
    r(5.5, 10.6, 5, K, true), r(5.5, 14, 5, K, true),
    r(15.6, 6.4, 2.3, K, true), r(15.6, 9.8, 2.3, K, true), r(15.6, 13.2, 2.3, K, true),
  ),
  'ind-healthcare': 'M8.5 3h5v5.5H19v5h-5.5V19h-5v-5.5H3v-5h5.5z',
  service: wrench,
  platform: monitor,
  workflows: join(r(3, 4.5, 7, 5.5), r(12, 12, 7, 5.5), r(9.5, 6.35, 4.4, B), r(12.1, 6.35, B, 6)),
  integrations: join(r(7.1, 2.5, B, 4.8), r(13.1, 2.5, B, 4.8), 'M5.5 7h11v4a5.5 5.5 0 0 1-11 0z', r(10.1, 15.8, B, 3.7)),
  security: shield,
  lifecycle: refresh,
  partners: people,
};

export const integrationIcons: Record<string, string> = {
  lissa: join(monitor, r(6.5, 6.8, 9, K, true), r(6.5, 9.8, 5.5, K, true)),
  signin: join(r(2, 5, 18, 12.5), disc(7.8, 9.8, 1.9, true), dome(7.8, 15.2, 3.2, 2.6, true), r(12.5, 8.6, 5, K, true), r(12.5, 11.8, 3.5, K, true)),
  servicedesk: join(
    'M2.5 6.5h17v3.2a1.8 1.8 0 0 0 0 3.6v3.2h-17v-3.2a1.8 1.8 0 0 0 0-3.6z',
    r(13.3, 7.6, 1.3, 1.6, true), r(13.3, 10.7, 1.3, 1.6, true), r(13.3, 13.8, 1.3, 1.6, true),
    r(5.5, 9.5, 5, K, true), r(5.5, 12.1, 3.4, K, true),
  ),
  erp: join(r(3, 4, 16, 14), r(4.4, 9.6, 3.8, 2.8, true), r(9.6, 9.6, 8, 2.8, true), r(4.4, 13.8, 3.8, 2.8, true), r(9.6, 13.8, 8, 2.8, true)),
  hr: people,
  endpoint: join(monitor, line([[8, 9.2], [10, 11.2], [14, 7.2]], 1.6, true)),
  api: join(line([[7, 5.5], [2.5, 11], [7, 16.5]], 2), line([[15, 5.5], [19.5, 11], [15, 16.5]], 2), line([[12.8, 3.8], [9.2, 18.2]], 2)),
  events: 'M12 2 5 12.5h6L10 20l7-10.5h-6z',
  file: join(poly([[4.5, 2.5], [13, 2.5], [17.5, 7], [17.5, 19.5], [4.5, 19.5]]), poly([[12, 3.9], [12, 8], [16.1, 8]], true), r(7.5, 11.2, 7, K, true), r(7.5, 14.4, 7, K, true)),
  sso: join(disc(11, 7, 4.2), disc(11, 7, 1.7, true), r(10.1, 10.5, B, 9), r(11.6, 14.2, 3, 1.7), r(11.6, 17.2, 2.4, 1.7)),
  shield,
  log: logDoc,
  roles: person(),
  eu: globe,
  partners: truck,
  logistics: truck,
  iso: join(
    shieldShape, disc(11, 9.4, 2.8, true),
    poly([[9.4, 12.6], [10.6, 12.6], [10, 15.8], [8.8, 15]], true), poly([[11.4, 12.6], [12.6, 12.6], [13.2, 15], [12, 15.8]], true),
  ),
  tenant: join(r(3, 3, 7, 7), r(12, 3, 7, 7), r(3, 12, 7, 7), r(12, 12, 7, 7)),
  teams: join(
    poly([[2.5, 4], [15, 4], [15, 13.3], [8.4, 13.3], [4.8, 16.5], [4.8, 13.3], [2.5, 13.3]]),
    poly([[16.4, 8], [19.5, 8], [19.5, 16.8], [18.2, 16.8], [18.2, 19.4], [15.3, 16.8], [11, 16.8], [11, 14.8], [16.4, 14.8]]),
  ),
  ai: join(
    r(5, 5, 12, 12),
    r(7.1, 2.5, B, 2.7), r(13.1, 2.5, B, 2.7), r(7.1, 16.8, B, 2.7), r(13.1, 16.8, B, 2.7),
    r(2.5, 7.1, 2.7, B), r(2.5, 13.1, 2.7, B), r(16.8, 7.1, 2.7, B), r(16.8, 13.1, 2.7, B),
    r(8.4, 8.4, 5.2, 5.2, true), r(9.8, 9.8, 2.4, 2.4),
  ),
  access: join(r(2.5, 5, 17, 12), r(5.5, 9.2, 5.5, K, true), r(5.5, 12.3, 3.5, K, true), r(14.6, 8.6, 1.6, 4.8, true)),
  filling: join(r(4, 3, 14, 5), r(4, 8.75, 14, 5), r(4, 14.5, 14, 5), r(9, 4.9, 4, 1.2, true), r(9, 10.65, 4, 1.2, true), r(9, 16.4, 4, 1.2, true)),
  service: wrench,
  /* Service partners (Integrations > Services): the client's own partner, suppliers, repair. */
  partner: join(disc(7, 7.2, 3), dome(7, 19.5, 5, 6.6), r(13, 11.5, 7, 8), r(14.8, 14.8, 3.4, K, true)),
  supplier: join(
    poly([[11, 2.6], [18.8, 6.5], [11, 10.4], [3.2, 6.5]]),
    poly([[2.6, 7.6], [10.3, 11.5], [10.3, 19.5], [2.6, 15.6]]),
    poly([[19.4, 7.6], [19.4, 15.6], [11.7, 19.5], [11.7, 11.5]]),
  ),
  repair: refresh,
};

/** Use case pages: who pays for the problem (pain cards) and the two benefit columns. */
export const whoIcons: Record<string, string> = {
  employee: person(),
  it: monitor,
  company: office,
};

/** Small extras: a clock (use case scene card), a person (quote avatars without a photo). */
export const miscIcons = {
  clock: join(disc(11, 11, 8), r(10.3, 6.5, K, 5.2, true), r(11.7, 10.3, 3.2, K, true)),
  person: person(),
};

const all: Record<string, string> = { ...solutionIcons, ...productIcons };
/** Icon for a menu link: its own icon key, else the slug of its /use-cases/<slug> or #section href. */
export const iconFor = (item: { href: string; icon?: string }) => all[item.icon ?? item.href.replace('/use-cases/', '').replace('#', '')];
/** Icon for a tile link, from its /use-cases/<slug> href. */
export const iconForHref = (href: string) => solutionIcons[href.replace('/use-cases/', '')];

/**
 * Workflows page: where a request starts, how the drawer opens, the five actions and the record.
 * Actions share one drawer shape (the tray at the bottom) so they read as a set.
 */
export const handoverIcons: Record<string, string> = {
  app: join(r(6.5, 2, 9, 18), r(9.75, 16.4, 2.5, 1.2, true)),
  qr,
  pin: join(r(2, 6, 18, 10), r(5.6, 10.1, B, B, true), r(10.1, 10.1, B, B, true), r(14.6, 10.1, B, B, true)),
  pickup: join(tray, r(10.1, 6, B, 6), poly([[6.8, 7], [11, 2.5], [15.2, 7]])),
  return: join(tray, r(10.1, 2.5, B, 6), poly([[6.8, 7.5], [15.2, 7.5], [11, 12]])),
  swap: join(r(3, 6.6, 11.5, B), poly([[14, 3.6], [18.4, 7.5], [14, 11.4]]), r(7.5, 13.6, 11.5, B), poly([[8, 10.6], [3.6, 14.5], [8, 18.4]])),
  fill: join(tray, r(5.5, 9.6, 11, 2.2), r(7, 6.2, 8, 2.2), r(8.5, 2.8, 5, 2.2)),
  empty: join(tray, line([[6.5, 11], [13.6, 3.9]], B), poly([[10, 2.4], [16.6, 2.4], [16.6, 9]])),
  check: line([[4.5, 11.5], [9, 16], [17.5, 6.5]], 2.2),
  validity: stopwatch,
};

/** Locker page: what every Spind has on board. */
export const hardwareIcons: Record<string, string> = {
  screen: join(r(4.5, 2, 13, 18), r(7, 4.8, 8, 7.5, true), r(9.5, 14.8, 3, K, true)),
  badge: join(r(1.5, 6, 11.5, 11), r(4, 9.6, 5.5, K, true), r(4, 12.6, 3.5, K, true), arc(13.8, 11.5, 3.4, -58, 58, B), arc(13.8, 11.5, 6.1, -50, 50, B)),
  qr,
  light: join(r(3, 9.5, 16, 8), r(8.5, 12.8, 5, K, true), r(10.1, 2, B, 4.2), line([[5.4, 3.4], [7.4, 5.8]], B), line([[16.6, 3.4], [14.6, 5.8]], B)),
};

/** Any icon by key, for components that mix sets (integration, handover and hardware icons). */
export const anyIcon = (k: string) => integrationIcons[k] ?? handoverIcons[k] ?? hardwareIcons[k] ?? '';

/** Platform feature cards. */
export const featureIcons: Record<string, string> = {
  status: line([[2, 11], [6, 11], [8, 5.5], [12, 16.5], [14, 11], [20, 11]], B),
  capacity: join(r(3, 3, 16, 4.6), r(3, 8.7, 16, 4.6), r(3, 14.4, 16, 4.6), r(4.4, 15.8, 13.2, B, true)),
  requests: join(
    r(4.5, 2.5, 13, 17),
    line([[7.2, 8.4], [9, 10.2], [12, 7.2]], K, true), line([[7.2, 13.6], [9, 15.4], [12, 12.4]], K, true),
    r(13.4, 8, 2.4, K, true), r(13.4, 13.2, 2.4, K, true),
  ),
  expiry: stopwatch,
  log: logDoc,
  maps: join(
    poly([[2, 5], [7.3, 3.2], [7.3, 17.2], [2, 19]]),
    poly([[8.7, 3.2], [13.3, 4.8], [13.3, 18.8], [8.7, 17.2]]),
    poly([[14.7, 4.8], [20, 3], [20, 17], [14.7, 18.8]]),
  ),
};
