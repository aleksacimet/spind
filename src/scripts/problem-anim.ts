/**
 * Home "The problem": each card's snapshot plays a short story in a loop (see sections/Problem.astro for the stories).
 *
 * The server markup is each story's last frame, so without JS or with reduced motion nothing here runs and every card
 * shows the whole problem. With motion allowed, each snapshot is set to its first frame, starts once its card is half
 * on screen (cards that come into view together start one after another, so the eye travels across them), stops when
 * the card leaves the screen or the tab is hidden, and comes back with a short fade to the first frame.
 *
 * The script only switches classes and text; the motion itself is CSS transitions in Problem.astro.
 */

type At = (ms: number, fn: () => void) => void;
interface Story {
  /** Jump to the first frame, no transitions. */
  first(): void;
  /** Schedule one round. fresh: the snapshot already shows the first frame. Returns the round's length in ms. */
  loop(at: At, fresh: boolean): number;
}

const FADE = 320; // between rounds: fade out, jump to the first frame, fade in

/** Run fn with every transition in root switched off, so the change lands at once. */
function instant(root: HTMLElement, fn: () => void) {
  root.classList.add('no-anim');
  fn();
  void root.offsetWidth;
  root.classList.remove('no-anim');
}

/** Fade the round's moving parts out, jump to the first frame, fade back in. Returns when the next step can start. */
function fadeToFirst(root: HTMLElement, at: At, story: Story): number {
  at(0, () => root.classList.add('is-fading'));
  at(FADE, () => instant(root, () => story.first()));
  at(FADE + 60, () => root.classList.remove('is-fading'));
  return FADE + 400;
}

/* ---------- Rolling characters ---------- */
const chars = (text: string) => [...text].map((c) => `<span class="ch"><span>${c}</span></span>`).join('');
/** Set the text at once. */
function setRoll(el: HTMLElement, text: string) {
  el.innerHTML = chars(text);
}
/** Roll to new text: each changed character slides up and out, the new one slides in from below. */
function roll(el: HTMLElement, text: string, ms = 260) {
  if (!el.querySelector('.ch')) setRoll(el, el.textContent ?? '');
  const slots = [...el.children] as HTMLElement[];
  if (slots.length !== text.length) { setRoll(el, text); return; }
  el.style.setProperty('--roll', `${ms}ms`);
  [...text].forEach((c, i) => {
    const slot = slots[i];
    const cur = slot.lastElementChild as HTMLElement;
    if (cur.textContent === c) return;
    const next = document.createElement('span');
    next.className = 'in';
    next.textContent = c;
    cur.className = 'out';
    slot.append(next);
    window.setTimeout(() => cur.remove(), ms);
  });
}

/* ---------- Talent waste: handovers cut in on top of today's projects ---------- */
function waste(root: HTMLElement): Story {
  const list = root.querySelector<HTMLElement>('.s-agenda')!;
  const hos = [...root.querySelectorAll<HTMLElement>('[data-ho]')];
  const prs = [...root.querySelectorAll<HTMLElement>('[data-pr]')];
  const meter = root.querySelector<HTMLElement>('[data-meter]')!;
  const fmt = JSON.parse(root.dataset.fmt ?? '{}') as { hm: string; h: string; m: string };
  const mins = hos.map((h) => Number(h.dataset.min));
  const slots = Math.round(list.clientHeight / 28) || 4; // visible rows
  const fmtMin = (min: number) => {
    const h = Math.floor(min / 60), m = min % 60;
    return (h && m ? fmt.hm : h ? fmt.h : fmt.m).replace('{h}', String(h)).replace('{m}', String(m));
  };
  let shown = 0;
  let raf = 0;
  const count = (to: number, ms = 750) => {
    cancelAnimationFrame(raf);
    const from = shown, t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      shown = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      meter.textContent = fmtMin(shown);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  /** s handovers have cut in (newest on top); late: the last project left is postponed. */
  const set = (s: number, late = false) => {
    hos.forEach((h, j) => {
      h.classList.toggle('is-in', j < s);
      h.style.setProperty('--slot', String(j < s ? s - 1 - j : 0));
    });
    prs.forEach((p, k) => {
      p.style.setProperty('--slot', String(s + k));
      p.classList.toggle('is-off', s + k >= slots);
      p.classList.toggle('is-late', late && k === 0);
    });
  };
  return {
    first() {
      cancelAnimationFrame(raf);
      set(0);
      shown = 0;
      meter.textContent = fmtMin(0);
    },
    loop(at, fresh) {
      let t = fresh ? 500 : fadeToFirst(root, at, this);
      let total = 0;
      hos.forEach((_, j) => {
        total += mins[j];
        const to = total;
        at(t, () => { set(j + 1); count(to); });
        t += 1050;
      });
      at(t - 250, () => set(hos.length, true));
      return t + 3600;
    },
  };
}

/* ---------- Hybrid work: a scheduler sweeps the week for a common day ---------- */
function hybrid(root: HTMLElement): Story {
  const weeks = JSON.parse(root.dataset.weeks ?? '[]') as { name: string; on: number[][] }[];
  const grid = root.querySelector<HTMLElement>('.s-week')!;
  const days = [...root.querySelectorAll<HTMLElement>('[data-day]')];
  const marks = [...root.querySelectorAll<HTMLElement>('[data-x]')];
  const cells = new Map([...root.querySelectorAll<HTMLElement>('[data-cell]')].map((c) => [c.dataset.cell!, c]));
  const scan = root.querySelector<HTMLElement>('[data-scan]')!;
  const weekEl = root.querySelector<HTMLElement>('[data-week]')!;
  const note = root.querySelector<HTMLElement>('[data-note]')!;
  let week = 0;

  const setWeek = (w: number, swap: boolean) => {
    week = w;
    weeks[w].on.forEach((row, r) => row.forEach((on, k) => cells.get(`${r}-${k}`)?.classList.toggle('is-on', !!on)));
    if (!swap) { weekEl.textContent = weeks[w].name; return; }
    weekEl.classList.add('is-swap');
    window.setTimeout(() => { weekEl.textContent = weeks[w].name; weekEl.classList.remove('is-swap'); }, 200);
  };
  const searching = (on: boolean) => {
    root.classList.toggle('is-searching', on);
    root.classList.toggle('is-none', !on);
    note.textContent = on ? root.dataset.searching ?? '' : root.dataset.none ?? '';
  };
  /** Frame column k: from above its day label to below the IT row, a little wider than the column. */
  const place = (k: number) => {
    const day = days[k], cell = cells.get(`1-${k}`)!;
    const top = day.offsetTop - 4;
    scan.style.width = `${day.offsetWidth + 6}px`;
    scan.style.height = `${cell.offsetTop + cell.offsetHeight + 4 - top}px`;
    scan.style.transform = `translate(${day.offsetLeft - 3}px, ${top}px)`;
  };
  const scanTo = (k: number) => {
    if (!scan.classList.contains('is-on')) { place(k); void grid.offsetWidth; scan.classList.add('is-on'); }
    else place(k);
    days.forEach((d, i) => d.classList.toggle('is-scan', i === k));
  };
  const scanOff = () => { scan.classList.remove('is-on'); days.forEach((d) => d.classList.remove('is-scan')); };

  /** One sweep from t: returns when it ends. */
  const sweep = (at: At, t: number) => {
    at(t, () => searching(true));
    days.forEach((_, k) => {
      at(t + 250 + k * 440, () => scanTo(k));
      at(t + 250 + k * 440 + 260, () => marks[k].classList.add('is-on'));
    });
    const end = t + 250 + days.length * 440;
    at(end, () => { scanOff(); searching(false); });
    return end;
  };
  const newWeek = (w: number) => { setWeek(w, true); marks.forEach((m) => m.classList.remove('is-on')); searching(true); };

  return {
    first() {
      scanOff();
      setWeek(0, false);
      marks.forEach((m) => m.classList.remove('is-on'));
      searching(true);
    },
    loop(at, fresh) {
      // Between rounds the week itself changes (a wave over the cells), no fade needed.
      let t = 300;
      if (!fresh || week !== 0) { at(0, () => newWeek(0)); t = 800; }
      t = sweep(at, t);
      at(t + 2200, () => newWeek(1));
      t = sweep(at, t + 2900);
      return t + 2600;
    },
  };
}

/* ---------- Many sites: requests come in everywhere, IT drives from headquarters ---------- */
function sites(root: HTMLElement): Story {
  const map = root.querySelector<HTMLElement>('.s-map')!;
  const nodes = new Map([...root.querySelectorAll<HTMLElement>('[data-node]')].map((n) => [n.dataset.node!, n]));
  const route = root.querySelector<SVGLineElement>('[data-route="graz"]')!;
  const drive = root.querySelector<HTMLElement>('[data-drive]')!;
  const dot = root.querySelector<HTMLElement>('[data-itdot]')!;
  const wait = root.querySelector<HTMLElement>('[data-wait]')!;
  const graz = nodes.get('graz')!;
  const counts: Record<string, number> = {};

  const total = () => Object.values(counts).reduce((a, b) => a + b, 0);
  const setCount = (key: string, n: number) => {
    counts[key] = n;
    const node = nodes.get(key)!;
    const badge = node.querySelector<HTMLElement>('[data-n]');
    if (badge && n > 0) badge.textContent = String(n);
    node.classList.toggle('is-req', n > 0);
  };
  const ping = (key: string) => {
    setCount(key, (counts[key] ?? 0) + 1);
    const node = nodes.get(key)!;
    node.classList.remove('is-ping');
    void node.offsetWidth; // restart the rings
    node.classList.add('is-ping');
    roll(wait, String(total()));
  };
  const goTo = (n: HTMLElement) => {
    dot.style.setProperty('--x', n.style.getPropertyValue('--x'));
    dot.style.setProperty('--y', n.style.getPropertyValue('--y'));
  };

  return {
    first() {
      nodes.forEach((n, key) => { if (key !== 'hq') setCount(key, 0); n.classList.remove('is-ping', 'is-done'); });
      goTo(nodes.get('hq')!);
      dot.classList.remove('is-on');
      route.classList.remove('is-on');
      drive.classList.remove('is-on');
      map.classList.remove('is-driving');
      setRoll(wait, '0');
    },
    loop(at, fresh) {
      const t = fresh ? 400 : fadeToFirst(root, at, this);
      at(t, () => ping('graz'));
      at(t + 750, () => {
        route.classList.add('is-on');
        map.classList.add('is-driving');
        dot.classList.add('is-on');
        drive.classList.add('is-on');
        goTo(graz);
      });
      at(t + 1500, () => ping('linz'));
      at(t + 2400, () => ping('store'));
      at(t + 3300, () => ping('linz'));
      // Arrives after the 3.3 s drive (CSS): the site is served, everyone else still waits.
      at(t + 4100, () => {
        map.classList.remove('is-driving');
        dot.classList.remove('is-on');
        setCount('graz', 0);
        graz.classList.add('is-done');
        roll(wait, String(total()));
      });
      return t + 8000;
    },
  };
}

/* ---------- Off-hours: Saturday, 06:12 ---------- */
function offhours(root: HTMLElement): Story {
  const clock = root.querySelector<HTMLElement>('[data-clock]')!;
  const msg = root.querySelector<HTMLElement>('[data-msg]')!;
  const toMin = (s: string) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmt = (min: number) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
  const arrive = toMin(root.dataset.time ?? '06:12');
  const end = toMin(root.dataset.end ?? '06:30');

  return {
    first() {
      root.classList.remove('is-msg', 'is-desk', 'is-late');
      msg.classList.remove('is-buzz');
      setRoll(clock, fmt(arrive - 2));
    },
    loop(at, fresh) {
      let t = fresh ? 500 : fadeToFirst(root, at, this);
      at(t, () => roll(clock, fmt(arrive - 1)));
      at(t + 750, () => roll(clock, fmt(arrive)));
      at(t + 900, () => root.classList.add('is-msg'));
      at(t + 1300, () => { msg.classList.remove('is-buzz'); void msg.offsetWidth; msg.classList.add('is-buzz'); });
      at(t + 1900, () => root.classList.add('is-desk'));
      // Time-lapse to the start of the shift: slow, fast, slow.
      t += 2900;
      const steps = end - arrive, span = 1700;
      for (let i = 1; i <= steps; i++) {
        const k = i / steps;
        at(t + span * (1 - Math.cos(Math.PI * k)) / 2, () => roll(clock, fmt(arrive + i), 110));
      }
      t += span;
      at(t + 200, () => root.classList.add('is-late'));
      return t + 3800;
    },
  };
}

const STORIES: Record<string, (root: HTMLElement) => Story> = { waste, hybrid, sites, offhours };

export function initProblemStories() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const players = [...document.querySelectorAll<HTMLElement>('[data-pa]')].flatMap((root) => {
    const make = STORIES[root.dataset.pa ?? ''];
    if (!make) return [];
    const story = make(root);
    instant(root, () => story.first());
    let timers: number[] = [];
    let running = false;
    let fresh = true;
    let onScreen = false;
    const at: At = (ms, fn) => { timers.push(window.setTimeout(fn, ms)); };
    const round = () => {
      timers = [];
      const len = story.loop(at, fresh);
      fresh = false;
      at(len, round);
    };
    return [{
      root,
      card: root.closest<HTMLElement>('.pb-card') ?? root,
      get onScreen() { return onScreen; },
      set onScreen(v: boolean) { onScreen = v; },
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

  const byCard = new Map(players.map((p) => [p.card, p]));
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    entries
      .sort((a, b) => players.findIndex((p) => p.card === a.target) - players.findIndex((p) => p.card === b.target))
      .forEach((e) => {
        const p = byCard.get(e.target as HTMLElement);
        if (!p) return;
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
