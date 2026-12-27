import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { balls, ballGroups, type BallGroup } from '../../data/skillBalls';
import { projectBySlug } from '../../data/projects';
import { projectHref } from '../ui';
import { useReducedMotion } from '../../hooks/useScrollScene';

// The skills as a heap of balls on the stage floor. They fall in when the section arrives, and from then on they obey
// a small physics engine: gravity, collisions, rolling, friction. Scrolling shakes the floor, so they bounce; a mouse
// can pick one up and throw it. The outline colour is the kind of skill and the size is how many projects use it.
// Everything is drawn on one canvas, which stops drawing once the heap is still. The same names are in the page as a
// plain list for screen readers. With reduced motion the heap is shown already settled.

const G = 2300; // gravity, px/s²
const BOUNCE = 0.52;
const STEP = 1 / 180;
const FASTEST = 1900;

interface Body { i: number; r: number; x: number; y: number; px: number; py: number; vx: number; vy: number; a: number; w: number; touch: boolean; ball: HTMLCanvasElement; text: HTMLCanvasElement }

const count = (i: number) => balls[i].projects.length;
const weight = (i: number) => 1 + 0.24 * Math.log(count(i));
const colourOf = (g: BallGroup) => ballGroups.find((x) => x.id === g)!.colour;

function sprite(size: number, dpr: number, paint: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas');
  el.width = el.height = Math.ceil(size * 2 * dpr);
  const c = el.getContext('2d')!;
  c.scale(dpr, dpr);
  c.translate(size, size);
  paint(c);
  return el;
}

/** A glossy black ball with its outline in the colour of the group, lit from above. The light stays put as it rolls. */
function paintBall(r: number, colour: string, dpr: number) {
  return sprite(r + 2, dpr, (c) => {
    const body = c.createRadialGradient(-r * 0.35, -r * 0.45, r * 0.05, 0, 0, r);
    body.addColorStop(0, '#54585d');
    body.addColorStop(0.45, '#1d1f22');
    body.addColorStop(1, '#060607');
    c.fillStyle = body;
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    // Its own colour, thrown back by the floor.
    const glow = c.createRadialGradient(0, r * 0.75, 0, 0, r * 0.75, r * 0.95);
    glow.addColorStop(0, `${colour}3d`);
    glow.addColorStop(1, `${colour}00`);
    c.fillStyle = glow;
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    const line = Math.max(2.5, r * 0.065);
    c.lineWidth = line;
    c.strokeStyle = colour;
    c.beginPath(); c.arc(0, 0, r - line / 2, 0, 7); c.stroke();
    const shine = c.createLinearGradient(0, -r * 0.86, 0, -r * 0.3);
    shine.addColorStop(0, 'rgb(255 255 255 / 0.5)');
    shine.addColorStop(1, 'rgb(255 255 255 / 0)');
    c.fillStyle = shine;
    c.beginPath(); c.ellipse(0, -r * 0.55, r * 0.52, r * 0.28, 0, 0, 7); c.fill();
  });
}

function paintText(r: number, name: string, dpr: number) {
  return sprite(r, dpr, (c) => {
    const words = name.split(' ');
    const font = (s: number) => `650 ${s}px "Archivo Variable", Archivo, sans-serif`;
    c.font = font(100);
    const widest = Math.max(...words.map((w) => c.measureText(w).width));
    const size = Math.min(r * 0.52, (r * 1.62 * 100) / widest);
    c.font = font(size);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#fff';
    c.shadowColor = '#000';
    c.shadowBlur = 5 * dpr;
    words.forEach((w, k) => c.fillText(w, 0, (k - (words.length - 1) / 2) * size * 1.02 + size * 0.05));
  });
}

export default function SkillFloor() {
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [group, setGroup] = useState<BallGroup | null>(null);
  const live = useRef({ picked, group, hop: (_: BallGroup) => {}, draw: () => {} });
  live.current.picked = picked;
  live.current.group = group;

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    const dpr = Math.min(1.75, window.devicePixelRatio || 1);
    let W = 0; let H = 0; let floor = 0;
    let bodies: Body[] = [];
    let raf = 0; let last = 0; let debt = 0; let still = 0;
    let seen = false; let dropped = false;
    let shake = 0; let at = window.scrollY;
    let held: { b: Body; x: number; y: number; sx: number; sy: number; moved: boolean } | null = null;
    let gone = false;

    const measure = () => {
      const w = el.clientWidth; const h = el.clientHeight;
      const same = w === W;
      W = w; H = h;
      floor = H - (window.innerWidth < 900 ? 98 : 54); // a phone has its tabs below the floor
      el.width = Math.round(W * dpr); el.height = Math.round(H * dpr);
      return same;
    };

    const build = () => {
      // A phone gets the skills with the most projects behind them, at a size that can still be read.
      const small = W < 700;
      const order = balls.map((_, i) => i).sort((a, b) => count(b) - count(a));
      const use = small ? order.slice(0, 25) : order;
      const area = use.reduce((n, i) => n + Math.PI * weight(i) ** 2, 0);
      const unit = Math.min(66, Math.sqrt((W * floor * (small ? 0.36 : 0.34)) / area));
      bodies = use.map((i, k) => {
        const r = unit * weight(i);
        const col = (k * 0.618034) % 1; // spread over the width, never in rows
        const x = r + col * (W - 2 * r);
        const y = -r - k * unit * 0.55;
        return { i, r, x, y, px: x, py: y, vx: (col - 0.5) * 260, vy: 0, a: (col - 0.5) * 0.8, w: 0, touch: false, ball: paintBall(r, colourOf(balls[i].group), dpr), text: paintText(r, balls[i].name, dpr) };
      });
    };

    const step = (h: number) => {
      const hits: [Body, Body | null, number, number, number][] = []; // pair (or wall), normal, speed of approach
      for (const b of bodies) {
        if (held?.b === b) {
          b.vx = Math.max(-FASTEST, Math.min(FASTEST, (held.x - b.x) * 16));
          b.vy = Math.max(-FASTEST, Math.min(FASTEST, (held.y - b.y) * 16));
        } else b.vy += G * h;
        b.px = b.x; b.py = b.y;
        b.x += b.vx * h; b.y += b.vy * h;
        b.touch = false;
      }
      for (let k = 0; k < 4; k++) {
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i];
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j];
            const dx = b.x - a.x; const dy = b.y - a.y; const need = a.r + b.r;
            const d2 = dx * dx + dy * dy;
            if (d2 >= need * need || d2 === 0) continue;
            const d = Math.sqrt(d2); const nx = dx / d; const ny = dy / d;
            if (k === 0) hits.push([a, b, nx, ny, (b.vx - a.vx) * nx + (b.vy - a.vy) * ny]);
            const ma = held?.b === a ? 0.05 : 1 / (a.r * a.r); const mb = held?.b === b ? 0.05 : 1 / (b.r * b.r);
            const wa = held?.b === a ? 0 : held?.b === b ? 1 : ma / (ma + mb);
            const push = need - d;
            a.x -= nx * push * wa; a.y -= ny * push * wa;
            b.x += nx * push * (1 - wa); b.y += ny * push * (1 - wa);
            a.touch = b.touch = true;
          }
          if (a.x < a.r) { if (k === 0) hits.push([a, null, 1, 0, a.vx]); a.x = a.r; }
          if (a.x > W - a.r) { if (k === 0) hits.push([a, null, -1, 0, -a.vx]); a.x = W - a.r; }
          if (a.y > floor - a.r) { if (k === 0) hits.push([a, null, 0, -1, -a.vy]); a.y = floor - a.r; a.touch = true; }
        }
      }
      for (const b of bodies) { b.vx = (b.x - b.px) / h; b.vy = (b.y - b.py) / h; }
      for (const [a, b, nx, ny, was] of hits) {
        if (was > -70) continue; // resting, not hitting
        const want = -was * BOUNCE;
        if (b) {
          const now = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (now >= want) continue;
          const wa = (b.r * b.r) / (a.r * a.r + b.r * b.r);
          a.vx -= nx * (want - now) * wa; a.vy -= ny * (want - now) * wa;
          b.vx += nx * (want - now) * (1 - wa); b.vy += ny * (want - now) * (1 - wa);
        } else {
          const now = a.vx * nx + a.vy * ny;
          if (now < want) { a.vx += nx * (want - now); a.vy += ny * (want - now); }
        }
      }
      for (const b of bodies) {
        const drag = b.touch ? 1 - 1.7 * h : 1 - 0.12 * h;
        b.vx *= drag; b.vy *= 1 - 0.12 * h;
        const v = Math.hypot(b.vx, b.vy);
        if (v > FASTEST) { b.vx *= FASTEST / v; b.vy *= FASTEST / v; }
        // It rolls with its speed, and its weight sits under the name, so it always rocks back to be read.
        if (b.touch) b.w += (b.vx / b.r - b.w) * Math.min(1, 9 * h);
        b.w += (-Math.sin(b.a) * 26 - b.w * 2.6) * h;
        b.a += b.w * h;
      }
    };

    const draw = () => {
      const { picked: on, group: g } = live.current;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      const dim = (b: Body) => (g && balls[b.i].group !== g ? 0.22 : 1);
      // The polished floor: each low ball is mirrored in it, fading with depth.
      c.save();
      c.beginPath(); c.rect(0, floor, W, H - floor); c.clip();
      for (const b of bodies) {
        const gap = floor - b.y - b.r;
        if (gap > 50) continue;
        c.globalAlpha = 0.34 * dim(b) * (1 - Math.max(0, gap) / 50);
        c.setTransform(dpr, 0, 0, -dpr, 0, 2 * floor * dpr);
        c.drawImage(b.ball, b.x - b.r - 2, b.y - b.r - 2, (b.r + 2) * 2, (b.r + 2) * 2);
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.globalAlpha = 1;
      const fade = c.createLinearGradient(0, floor, 0, H);
      fade.addColorStop(0, 'rgb(0 0 0 / 0)');
      fade.addColorStop(1, '#000');
      c.fillStyle = fade;
      c.fillRect(0, floor, W, H - floor);
      c.restore();
      for (const b of bodies) {
        if (b.y < -b.r) continue;
        c.globalAlpha = dim(b);
        c.drawImage(b.ball, b.x - b.r - 2, b.y - b.r - 2, (b.r + 2) * 2, (b.r + 2) * 2);
        c.save();
        c.translate(b.x, b.y); c.rotate(b.a);
        c.drawImage(b.text, -b.r, -b.r, b.r * 2, b.r * 2);
        c.restore();
        if (b.i === on) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(b.x, b.y, b.r + 2.5, 0, 7); c.stroke(); }
      }
      c.globalAlpha = 1;
    };
    live.current.draw = () => { if (!raf) draw(); };

    const frame = (now: number) => {
      raf = 0;
      if (shake > 0) {
        for (const b of bodies) if (b.touch && held?.b !== b) {
          b.vy -= Math.min(1280, 140 + shake * 11) * (0.35 + Math.random() * 0.65);
          b.vx += (Math.random() - 0.5) * Math.min(560, shake * 7);
        }
        shake = 0; still = 0;
      }
      debt = Math.min(debt + (now - last) / 1000, 0.05);
      last = now;
      while (debt >= STEP) { step(STEP); debt -= STEP; }
      draw();
      still = held || bodies.some((b) => Math.abs(b.vx) + Math.abs(b.vy) > 14 || Math.abs(b.w) > 0.06) ? 0 : still + 1;
      if (seen && still < 40) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      still = 0;
      if (raf || !seen || !dropped || reduced) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    live.current.hop = (g) => {
      for (const b of bodies) if (balls[b.i].group === g) { b.vy = -760 - Math.random() * 320; b.vx += (Math.random() - 0.5) * 240; }
      wake();
    };
    const settle = () => { for (let k = 0; k < 1500; k++) step(STEP); for (const b of bodies) b.a = 0; draw(); };

    const start = () => {
      if (gone) return;
      measure(); build();
      if (reduced) { dropped = true; settle(); }
    };
    void document.fonts.load('650 20px "Archivo Variable"').then(start, start);

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (e.intersectionRatio > 0.3) dropped = true;
      if (seen) wake();
    }, { threshold: [0, 0.3, 0.6] });
    io.observe(el);
    const ro = new ResizeObserver(() => { if (!bodies.length) return; if (!measure()) build(); if (reduced) settle(); else wake(); });
    ro.observe(el);
    const onScroll = () => { const d = Math.abs(window.scrollY - at); at = window.scrollY; if (!seen || !dropped || d > window.innerHeight) return; shake += d; wake(); };
    window.addEventListener('scroll', onScroll, { passive: true });

    const spot = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const under = (p: { x: number; y: number }) => bodies.find((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r);
    const down = (e: PointerEvent) => {
      const p = spot(e); const b = under(p);
      if (!b) { setPicked(null); return; }
      setPicked(b.i);
      if (e.pointerType === 'touch' || reduced) return; // a finger scrolls the page
      held = { b, ...p, sx: p.x, sy: p.y, moved: false };
      el.setPointerCapture(e.pointerId);
      e.preventDefault();
      wake();
    };
    const move = (e: PointerEvent) => {
      const p = spot(e);
      if (held) { held.x = Math.max(held.b.r, Math.min(W - held.b.r, p.x)); held.y = Math.min(floor - held.b.r, p.y); wake(); return; }
      if (e.pointerType === 'mouse') el.style.cursor = under(p) ? 'grab' : '';
    };
    const up = () => { held = null; wake(); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [reduced]);

  useEffect(() => { live.current.draw(); }, [picked, group]);

  const p = picked === null ? null : balls[picked];
  return (
    <section id="skills" data-section="skills" aria-labelledby="skills-title" className="floor" data-still={reduced || undefined}>
      <div className="floor-stage">
        <div className="spot-lights" aria-hidden><i className="beam beam-l" /><i className="beam beam-r" /></div>
        <canvas ref={canvas} className="floor-canvas" aria-hidden />
        <div className="shell floor-head">
          <div>
            <h2 id="skills-title" className="stage-title">Skills</h2>
            <ul className="floor-key">
              {ballGroups.map((g) => (
                <li key={g.id}>
                  <button type="button" aria-pressed={group === g.id} style={{ ['--c' as string]: g.colour }} onClick={() => { const next = group === g.id ? null : g.id; setGroup(next); if (next) live.current.hop(next); }}>{g.title}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="floor-note" aria-live="polite">
            {p ? (
              <>
                <p className="floor-name" style={{ ['--c' as string]: colourOf(p.group) }}>{p.name}</p>
                <p>In {p.projects.length} {p.projects.length === 1 ? 'project' : 'projects'}: {p.projects.slice(0, 3).map((s, i) => <span key={s}>{i > 0 && ', '}<Link to={projectHref(s)} className="link">{projectBySlug(s)!.name}</Link></span>)}</p>
              </>
            ) : (
              <>
                {reduced ? <p>Select one to see where I used it.</p> : <p>Scroll and they bounce. <span className="floor-mouse">Grab one and throw it.</span><span className="floor-touch">Tap one to see where I used it.</span></p>}
                <p>The bigger the ball, the more projects use it.</p>
              </>
            )}
            <Link to="/skills" className="floor-all">Every skill, with its projects</Link>
          </div>
        </div>
        <div className="sr-only">{ballGroups.map((g) => <p key={g.id}>{g.title}: {balls.filter((b) => b.group === g.id).map((b) => b.name).join(', ')}.</p>)}</div>
      </div>
    </section>
  );
}
