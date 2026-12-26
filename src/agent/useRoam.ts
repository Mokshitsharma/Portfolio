import { useEffect, useRef, useState, type RefObject } from 'react';

// Naman's flight. Its place on the screen follows the scroll: every section has a resting spot at the edge of the
// window, and while a boundary between two sections crosses the middle of the screen, Naman flies the curve between
// their spots, shedding glitter and snow. When scrolling stops midway it carries on to the nearer spot, so it never
// rests on the text. On the home page the flight starts from the guide beside "Hi, I'm".
// Positions are written straight to the element, so nothing re-renders while it flies.

type Spot = 'br' | 'bl' | 'mr' | 'gate';
interface P { x: number; y: number }

const SIZE = 68;
const EDGE = 16;
// Gold and white glitter, pale blue snow.
const GLITTER = ['#ffe9b0', '#f4c95d', '#ffffff', '#c9a45c'];
const SNOW = ['#ffffff', '#dcecff'];
const EVERY = 7; // one flake for this many pixels of flight
const MOST = 320;
interface Flake { x: number; y: number; vx: number; vy: number; born: number; life: number; size: number; star: boolean; colour: string; phase: number }

// The contact card has its buttons on the left, so Naman rests on the right there.
const HOME: [string, Spot][] = [
  ['about', 'mr'], ['results', 'gate'], ['doors', 'bl'], ['projects', 'br'], ['experience', 'bl'], ['certifications', 'mr'],
  ['skills', 'bl'], ['testimonials', 'br'], ['more', 'bl'], ['contact', 'br'],
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function place(spot: Spot, inner: boolean): P {
  const right = innerWidth - SIZE - EDGE;
  const low = innerHeight - SIZE - EDGE;
  if (spot === 'bl') return { x: EDGE, y: inner ? low - 60 : low }; // above "Back to the doors" on inner pages
  // Among the four results: standing in the gateway, or beside it on a phone.
  if (spot === 'gate') return innerWidth >= 900 ? { x: innerWidth / 2 - SIZE / 2, y: innerHeight * 0.9 - SIZE } : { x: right, y: innerHeight / 2 - SIZE / 2 };
  if (spot === 'mr' && innerWidth >= 900) return { x: right, y: innerHeight * 0.5 };
  return { x: right, y: low };
}

function curve(a: P, b: P, t: number): P {
  const c = { x: (a.x + b.x) / 2, y: Math.max(90, Math.min(a.y, b.y) - innerHeight * 0.34) };
  const u = 1 - t;
  return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y };
}

export function useRoam(dock: RefObject<HTMLDivElement | null>, sky: RefObject<HTMLCanvasElement | null>, o: { pathname: string; reduced: boolean; hushed: boolean; frozen: boolean }) {
  const [out, setOut] = useState(false); // false while Naman is still the guide on the opening screen
  const opts = useRef(o);
  opts.current = o;
  const pos = useRef<P | null>(null);
  const wake = useRef(() => {});

  useEffect(() => {
    let raf = 0;
    let last = 0;
    let scrolled = performance.now();
    let flakes: Flake[] = [];
    let owed = 0;
    let isOut: boolean | null = null;

    const goal = (idle: boolean): { p: P; home: boolean } => {
      const { pathname, hushed } = opts.current;
      const inner = pathname !== '/';
      const guide = inner ? null : document.querySelector('.guide');
      let stops: { y: number; spot: Spot }[];
      let at: P;
      if (inner) {
        at = place('br', true);
        const reach = document.documentElement.scrollHeight - innerHeight * 0.6;
        stops = [];
        for (let k = 1; k * 1.4 * innerHeight < reach; k++) stops.push({ y: k * 1.4 * innerHeight, spot: k % 2 ? 'bl' : 'br' });
      } else {
        const g = guide?.getBoundingClientRect();
        at = g ? { x: g.left, y: Math.max(80, g.bottom - 74) } : place('br', false);
        stops = HOME.flatMap(([id, spot]) => {
          const el = document.getElementById(id);
          return el ? [{ y: el.getBoundingClientRect().top + scrollY, spot }] : [];
        });
      }
      const mid = scrollY + innerHeight / 2;
      const half = innerHeight * 0.45;
      let home = !!guide;
      stops.forEach((s) => {
        let t = clamp01((mid - (s.y - half)) / (2 * half));
        if (idle) t = Math.round(t);
        if (t <= 0) return;
        home = false;
        at = hushed ? place('br', inner) : curve(at, place(s.spot, inner), t);
      });
      return { p: at, home };
    };

    const paint = (now: number) => {
      const c = sky.current;
      const g = c?.getContext('2d');
      if (!c || !g) return;
      const k = Math.min(devicePixelRatio, 1.5);
      if (c.width !== Math.round(innerWidth * k) || c.height !== Math.round(innerHeight * k)) { c.width = Math.round(innerWidth * k); c.height = Math.round(innerHeight * k); }
      g.setTransform(k, 0, 0, k, 0, 0);
      g.clearRect(0, 0, innerWidth, innerHeight);
      flakes = flakes.filter((f) => now - f.born < f.life);
      for (const f of flakes) {
        const t = (now - f.born) / 1000;
        const left = 1 - (now - f.born) / f.life;
        // Thrown off quickly, slowed by the air, then falling with a sway.
        const push = 1 - Math.exp(-t * 3);
        const x = f.x + f.vx * push + Math.sin(t * 2.4 + f.phase) * 9 * t;
        const y = f.y + f.vy * push + (f.star ? 26 : 44) * t * t * 0.6 + 10 * t;
        g.fillStyle = f.colour;
        if (f.star) {
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * 7 + f.phase));
          const a = f.size * (0.6 + 0.4 * twinkle) * Math.min(1, left * 2);
          const b = a * 0.2;
          g.globalAlpha = Math.min(1, left * 1.8) * twinkle;
          g.beginPath();
          g.moveTo(x, y - a); g.quadraticCurveTo(x + b * 0.4, y - b * 0.4, x + a, y); g.quadraticCurveTo(x + b * 0.4, y + b * 0.4, x, y + a);
          g.quadraticCurveTo(x - b * 0.4, y + b * 0.4, x - a, y); g.quadraticCurveTo(x - b * 0.4, y - b * 0.4, x, y - a);
          g.fill();
        } else {
          g.globalAlpha = Math.min(1, left * 1.6) * 0.85;
          g.beginPath(); g.arc(x, y, f.size * 0.3, 0, 6.283); g.fill();
        }
      }
      g.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      const el = dock.current;
      if (!el) { last = 0; return; }
      const { reduced, frozen } = opts.current;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const idle = now - scrolled > 350;
      const { p, home } = goal(idle || reduced);
      const from = pos.current ?? p;
      const ease = reduced ? 1 : 1 - Math.exp(-dt * 8);
      // While the menu is open it stays put.
      const next = frozen ? from : { x: from.x + (p.x - from.x) * ease, y: from.y + (p.y - from.y) * ease };
      const vx = next.x - from.x;
      const vy = next.y - from.y;
      const step = Math.hypot(vx, vy);
      const gap = Math.hypot(p.x - next.x, p.y - next.y);
      const there = frozen || gap < 1;
      pos.current = there && !frozen ? p : next;

      const nowOut = !(home && gap < 6);
      if (nowOut !== isOut) {
        isOut = nowOut;
        setOut(nowOut);
        document.documentElement.toggleAttribute('data-naman-out', nowOut);
      }
      const lean = Math.min(0.2, step / 110);
      const angle = Math.atan2(vy, vx);
      el.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
      el.style.setProperty('--fly', step > 0.6 ? `rotate(${angle}rad) scale(${1 + lean}, ${1 - lean}) rotate(${-angle}rad)` : 'none');
      const off = next.x + SIZE / 2 - innerWidth / 2;
      el.dataset.side = Math.abs(off) < 40 && innerWidth >= 900 ? 'middle' : off < 0 ? 'left' : 'right';
      el.toggleAttribute('data-moving', gap > 24);
      if (!reduced && nowOut && step > 0.8) {
        owed += step / EVERY;
        for (; owed >= 1; owed--) {
          if (flakes.length >= MOST) continue;
          const k = Math.random();
          const star = Math.random() < 0.6;
          const set = star ? GLITTER : SNOW;
          flakes.push({
            x: from.x + vx * k + SIZE / 2 + (Math.random() - 0.5) * SIZE * 0.7,
            y: from.y + vy * k + SIZE / 2 + (Math.random() - 0.5) * SIZE * 0.7,
            vx: (Math.random() - 0.5) * 50 - (vx / step) * 18,
            vy: (Math.random() - 0.5) * 50 - (vy / step) * 18,
            born: now, life: 900 + Math.random() * 1100, size: 4 + Math.random() * Math.random() * 11, star,
            colour: set[Math.floor(Math.random() * set.length)], phase: Math.random() * 6.283,
          });
        }
      }
      if (!reduced) paint(now);
      if (!there || !idle || flakes.length) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => { scrolled = performance.now(); go(); };
    wake.current = go;
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    go();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); document.documentElement.removeAttribute('data-naman-out'); };
  }, [dock, sky]);

  // A new page, the menu or "Hush" can move the goal without a scroll. Pages settle their height a little later.
  useEffect(() => {
    wake.current();
    const t = window.setTimeout(() => wake.current(), 600);
    return () => window.clearTimeout(t);
  }, [o.pathname, o.hushed, o.frozen, o.reduced]);

  return out;
}
