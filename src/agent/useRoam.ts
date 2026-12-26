import { useEffect, useRef, useState, type RefObject } from 'react';
import { orbColour } from '../components/NamanOrb';

// Naman's flight. Its place on the screen follows the scroll: every section has a resting spot at the edge of the
// window, and while a boundary between two sections crosses the middle of the screen, Naman flies the curve between
// their spots, leaving a coloured tail. When scrolling stops midway it carries on to the nearer spot, so it never
// rests on the text. On the home page the flight starts from the guide beside "Hi, I'm".
// Positions are written straight to the element, so nothing re-renders while it flies.

type Spot = 'br' | 'bl' | 'mr';
interface P { x: number; y: number }

const SIZE = 68;
const EDGE = 16;
const TAIL_MS = 750;
const TAIL = [orbColour.waiting, orbColour.listening, orbColour.working, '#f472b6', orbColour.thinking];

// The contact card has its buttons on the left, so Naman rests on the right there.
const HOME: [string, Spot][] = [
  ['about', 'mr'], ['doors', 'bl'], ['projects', 'br'], ['experience', 'bl'], ['certifications', 'mr'],
  ['skills', 'bl'], ['testimonials', 'br'], ['more', 'bl'], ['contact', 'br'],
];

/** The tail's colour after `d` pixels of flight, blending from one state colour to the next. */
const RGB = TAIL.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
function shade(d: number) {
  const k = d / 110;
  const a = RGB[Math.floor(k) % RGB.length];
  const b = RGB[(Math.floor(k) + 1) % RGB.length];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * (k % 1))).join(' ')})`;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function place(spot: Spot, inner: boolean): P {
  const right = innerWidth - SIZE - EDGE;
  const low = innerHeight - SIZE - EDGE;
  if (spot === 'bl') return { x: EDGE, y: inner ? low - 60 : low }; // above "Back to the doors" on inner pages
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
    let trail: { x: number; y: number; t: number; d: number }[] = [];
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
      trail = trail.filter((q) => now - q.t < TAIL_MS);
      // The soft glow first, cut square so its pieces do not overlap; then a solid core that fades by getting thinner.
      g.lineCap = 'butt';
      g.globalAlpha = 0.2;
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        g.strokeStyle = shade(b.d);
        g.lineWidth = 44 * (1 - (now - b.t) / TAIL_MS) + 2;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
      g.lineCap = 'round';
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        const life = 1 - (now - b.t) / TAIL_MS;
        g.strokeStyle = shade(b.d);
        g.globalAlpha = 1;
        g.lineWidth = 24 * life * life + 0.5;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        // Sparks that drift off the tail.
        if (i % 4 === 0) {
          const s = Math.sin(b.d * 12.9);
          g.fillStyle = g.strokeStyle;
          g.globalAlpha = life;
          g.beginPath(); g.arc(b.x + s * (1 - life) * 46, b.y + (1 - life) * 34, 3.2 * life, 0, 6.283); g.fill();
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
      el.dataset.side = next.x + SIZE / 2 < innerWidth / 2 ? 'left' : 'right';
      el.toggleAttribute('data-moving', gap > 24);
      if (!reduced && nowOut && step > 1.2) {
        const d = (trail[trail.length - 1]?.d ?? 0) + step;
        trail.push({ x: next.x + SIZE / 2, y: next.y + SIZE / 2, t: now, d });
      }
      if (!reduced) paint(now);
      if (!there || !idle || trail.length) raf = requestAnimationFrame(tick);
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
