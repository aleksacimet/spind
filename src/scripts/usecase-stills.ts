/**
 * Use case pictures: one still per use case, rendered from the same clay parts as the 3D heroes (hero-device.ts), so
 * cards, menus and lists read as the same visual language as the hero scenes. Each still is a close, simple
 * composition (one or two objects and one blue floor accent) that still reads at 120 px.
 *
 * Rendered in the browser on the dev-only page /dev/stills (src/pages/dev/[tool].astro) on a transparent background,
 * then saved by the dev server (astro.config.mjs, "spind-stills") to public/images/use-cases/<slug>-{400,800}.webp.
 * The site only ships the images; this file is never loaded by a public page.
 */
import {
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  SpotLight,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  arcArrow,
  blueMat,
  buildBadge,
  buildCharger,
  buildHeadset,
  buildLaptop,
  buildMagnifier,
  CLOSED_H,
  drawLostScreen,
  flat,
  floorCurve,
  floorSpot,
  lyingPhone,
  materials,
  pings,
  runner,
  screens,
  type Mats,
} from './hero-device';
import { buildLocker } from './locker-model';

type Still = {
  root: Group;
  /** Camera aim, elevation and turn (degrees) and the vertical world span to fit. */
  target: [number, number, number];
  elev: number;
  azim?: number;
  span: number;
  /** Where the key light aims (defaults to the camera target). */
  key?: [number, number, number];
  /** Freeze the floor accents (pings, dots) at a good moment. */
  tick?: (t: number, reduce: boolean) => void;
};

/** Faulty device swap: the broken laptop and its replacement, two blue arrows turning around the pair. */
function stillFaulty(M: Mats): Still {
  const root = new Group();
  const broken = buildLaptop(M, { screen: screens.faulty(), body: M.oldClay });
  broken.position.set(-0.56, 0, -0.5);
  broken.rotation.y = 0.42;
  const fresh = buildLaptop(M, { screen: screens.ready() });
  fresh.position.set(0.5, 0, 0.42);
  fresh.rotation.y = -0.42;
  // Two arrows chasing each other round the pair: heads at the right front and the left back.
  const arrows = new Group();
  const deg = MathUtils.degToRad;
  arrows.add(flat(new Mesh(arcArrow(1.52, 0.07, deg(198), deg(334)), blueMat(0.95)), 0.0014, -1));
  arrows.add(flat(new Mesh(arcArrow(1.52, 0.07, deg(18), deg(154)), blueMat(0.95)), 0.0014, -1));
  root.add(broken, fresh, arrows, floorSpot(3.8, 0.42));
  return { root, target: [-0.04, 0.28, 0.04], elev: 30, span: 3.8 };
}

/** Temporary devices: the loan laptop, its loan time as a dial of ticks on the floor, three quarters gone. */
function stillLoan(M: Mats): Still {
  const root = new Group();
  const lap = buildLaptop(M, { screen: screens.loan() });
  lap.rotation.y = -0.32;
  lap.position.set(0, 0, 0.05);
  lap.scale.setScalar(1.04);
  root.add(lap, floorSpot(3.2, 0.42));
  const N = 60;
  const R = 1.22;
  // Ticks run clockwise (seen from above); the remaining quarter of the loan sits at the front left, in view.
  const A0 = MathUtils.degToRad(178);
  const geo = new PlaneGeometry(0.026, 0.11);
  const lit = Math.round(N * 0.72);
  for (let i = 0; i < N; i++) {
    const a = A0 + (i / N) * Math.PI * 2;
    const m = new Mesh(geo, blueMat(i < lit ? (i === lit - 1 ? 1 : 0.82) : 0.14));
    m.rotation.set(-Math.PI / 2, 0, -a + Math.PI / 2);
    m.scale.y = i % 5 === 0 ? 1.6 : 1;
    m.position.set(Math.cos(a) * R, 0.0012, Math.sin(a) * R + 0.05);
    m.renderOrder = -1;
    root.add(m);
  }
  return { root, target: [0, 0.34, 0.05], elev: 32, span: 3.15 };
}

/** Lost device: the phone dropped screen up in lost mode, a magnifying glass over it, location pings around it. */
function stillLost(M: Mats): Still {
  const root = new Group();
  root.add(lyingPhone(M, drawLostScreen(), 0.5), floorSpot(2.4, 0.6));
  const ping = pings(root, { r0: 0.8, r1: 1.5 });
  const mag = buildMagnifier(M);
  mag.scale.setScalar(0.76);
  mag.rotation.set(-0.75, 0, -0.55);
  mag.position.set(0.42, 0.72, 0.28);
  root.add(mag);
  return { root, target: [0.08, 0.3, 0.05], elev: 46, span: 2.75, tick: (t, r) => ping(t, r) };
}

/** EOU rollout: a stack of old closed laptops, blue dots running from it to the new laptop, set up and ready. */
function stillRollout(M: Mats): Still {
  const root = new Group();
  const stack = new Group();
  [0.08, -0.12, 0.05, 0.2].forEach((turn, i) => {
    const l = buildLaptop(M, { open: false, body: M.oldClay });
    l.position.y = i * (CLOSED_H + 0.004);
    l.rotation.y = turn;
    stack.add(l);
  });
  stack.scale.setScalar(0.84);
  stack.position.set(-0.72, 0, -0.42);
  stack.rotation.y = 0.35;
  const lap = buildLaptop(M, { screen: screens.ready() });
  lap.scale.setScalar(0.9);
  lap.position.set(0.42, 0, 0.4);
  lap.rotation.y = -0.45;
  root.add(stack, lap, floorSpot(3.6, 0.4));
  const run = runner(root, floorCurve([-0.6, 0.25], [-0.05, 0.9], 0.25), { dots: 3, trail: 16, size: 0.03 });
  const ping = pings(root, { r0: 0.95, r1: 1.25, x: 0.42, z: 0.4, count: 2, strength: 0.6 });
  return {
    root,
    target: [-0.08, 0.3, 0.05],
    elev: 30,
    span: 3.7,
    tick: (t, r) => {
      run(t, r);
      ping(t, r);
    },
  };
}

/** Onboarding: the new hire's kit laid out for day one: laptop with a welcome, phone with the QR code, the badge. */
function stillOnboarding(M: Mats): Still {
  const root = new Group();
  const lap = buildLaptop(M, { screen: screens.welcome() });
  lap.position.set(-0.28, 0, -0.25);
  lap.rotation.y = -0.22;
  const phone = lyingPhone(M, screens.qr(), -0.35, 0.62);
  phone.position.set(0.88, 0, 0.5);
  const badge = buildBadge(M);
  badge.scale.setScalar(6);
  badge.rotation.set(-Math.PI / 2, 0, 0.32);
  badge.position.set(-0.72, 0.008, 0.78);
  root.add(lap, phone, badge, floorSpot(3.6, 0.42));
  const ping = pings(root, { r0: 0.55, r1: 0.95, x: 0.88, z: 0.5, strength: 0.75, count: 2 });
  return { root, target: [0.06, 0.34, 0.18], elev: 36, span: 3.35, tick: (t, r) => ping(t, r) };
}

/** Offboarding return: the leaver's kit going back into an open, lit drawer: laptop, phone being wiped, headset, charger. */
function stillOffboarding(M: Mats): Still {
  const root = new Group();
  const L = buildLocker({ modules: ['n8'] });
  const D = 4;
  L.setOpen(D, 1, false);
  L.root.scale.setScalar(1.75);
  L.root.position.set(0.62, 0, -0.72);
  L.root.rotation.y = -0.3;
  const kit = new Group();
  const lap = buildLaptop(M, { open: false });
  lap.scale.setScalar(0.7);
  lap.rotation.y = 0.25;
  const phone = lyingPhone(M, screens.wipe(), 0.6, 0.36, CLOSED_H * 0.7);
  phone.rotation.y = 0.25;
  phone.position.set(0.05, 0, 0.04);
  const headset = buildHeadset(M);
  headset.scale.setScalar(0.85);
  headset.position.set(-0.55, 0, 0.6);
  headset.rotation.y = 0.5;
  const charger = buildCharger(M);
  charger.position.set(0.45, 0, 0.62);
  charger.rotation.y = -0.4;
  kit.add(lap, phone, headset, charger);
  kit.scale.setScalar(1.2);
  kit.position.set(-0.42, 0, 0.44);
  root.add(L.root, kit, floorSpot(3.6, 0.42));
  const run = runner(root, floorCurve([-0.15, 0.15], [0.45, -0.3], 0.2), { dots: 3, trail: 14, size: 0.03 });
  return { root, target: [-0.02, 0.6, 0.05], elev: 24, span: 3.8, key: [0, 0.5, 0], tick: (t, r) => run(t, r) };
}

/** Multi-site IT: three branches, each with its own Spind, linked by blue routes, pinging. */
function stillMultiSite(): Still {
  const root = new Group();
  const sites: [number, number, Parameters<typeof buildLocker>[0]['modules']][] = [
    [-1.05, -0.25, ['master', 's24']],
    [1.0, -0.5, ['master']],
    [0.1, 0.8, ['master', 'n8']],
  ];
  const ticks: ((t: number, r: boolean) => void)[] = [];
  sites.forEach(([x, z, mods], i) => {
    const L = buildLocker({ modules: mods, screenDrawer: i === 2 ? 5 : null });
    L.root.position.set(x, 0, z);
    L.root.rotation.y = [0.3, -0.25, 0][i];
    const spot = floorSpot(1.6, 0.42);
    spot.position.set(x, 0.0008, z + 0.3);
    root.add(L.root, spot);
    ticks.push(pings(root, { r0: 0.6, r1: 1.0, x, z: z + 0.25, count: 2, offset: i * 0.25, strength: 0.6 }));
  });
  const P = sites.map(([x, z]) => [x, z + 0.42] as [number, number]);
  for (const [a, b, bend] of [[0, 1, 0.2], [1, 2, 0.2], [2, 0, 0.2]] as const) ticks.push(runner(root, floorCurve(P[a], P[b], bend), { dots: 2, trail: 18, size: 0.024 }));
  return { root, target: [0, 0.42, 0.15], elev: 32, span: 3.95, tick: (t, r) => ticks.forEach((f) => f(t, r)) };
}

const STILLS: Record<string, (M: Mats) => Still> = {
  'faulty-device-swap': stillFaulty,
  'temporary-device': stillLoan,
  'lost-device': stillLost,
  'eou-rollout': stillRollout,
  onboarding: stillOnboarding,
  offboarding: stillOffboarding,
  'multi-site': stillMultiSite,
};
export const STILL_SLUGS = Object.keys(STILLS);

let renderer: WebGLRenderer | null = null;
let M: Mats | null = null;

/** Render one still to a square canvas of `size` px (transparent background). */
export function renderStill(slug: string, size: number): HTMLCanvasElement {
  if (!renderer) {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFShadowMap;
  }
  M ??= materials();
  renderer.setPixelRatio(1);
  renderer.setSize(size, size, false);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  pmrem.dispose();

  const S = STILLS[slug](M);
  scene.add(S.root);
  S.tick?.(0, true);

  // Same studio as the hero scenes: soft key spot from the upper left, cool fill, a rim from behind.
  const key = new SpotLight(0xffffff, 1.55, 0, 0.5, 1, 0);
  key.position.set(-1.2, 5, 3.6);
  key.target.position.set(...(S.key ?? S.target));
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096);
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 10;
  key.shadow.radius = 14;
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.01;
  scene.add(key, key.target);
  const fill = new DirectionalLight(0xe4ecff, 0.35);
  fill.position.set(3, 1.6, 2);
  const rim = new DirectionalLight(0xbcd6ff, 0.5);
  rim.position.set(1.5, 2.5, -3);
  scene.add(fill, rim);
  const floor = new Mesh(new PlaneGeometry(12, 12), new ShadowMaterial({ color: 0x0d1015, opacity: 0.1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const camera = new PerspectiveCamera(18, 1, 0.5, 60);
  const el = MathUtils.degToRad(S.elev);
  const az = MathUtils.degToRad(S.azim ?? 0);
  const dist = S.span / 2 / Math.tan(MathUtils.degToRad(camera.fov / 2));
  const [tx, ty, tz] = S.target;
  camera.position.set(tx + Math.sin(az) * Math.cos(el) * dist, ty + Math.sin(el) * dist, tz + Math.cos(az) * Math.cos(el) * dist);
  camera.lookAt(tx, ty, tz);

  renderer.render(scene, camera);
  const out = document.createElement('canvas');
  out.width = out.height = size;
  out.getContext('2d')!.drawImage(renderer.domElement, 0, 0);
  scene.environment?.dispose();
  return out;
}
