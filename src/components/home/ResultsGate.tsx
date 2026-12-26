import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { clamp01, mix, seg, useReducedMotion, useScrollScene } from '../../hooks/useScrollScene';

// An arched gate comes down over the section before it (`children`): round at the top, straight at the sides. It
// stops as an open gateway and sends out four arrows, each landing on one top result. Then its two flaps swing shut
// and the whole wall rises, leaving the black stage of the project show. The section
// underneath stays still while the gate closes in, and dims as the gateway takes its final size.
// Everything follows the scroll and is written straight to the elements. With reduced motion the end state is shown.

const RESULTS = [
  { value: 'About 400', unit: 'bookings a day', text: 'At Movigo, up from about 140, on the marketplace I built.', to: '/projects/movigo', link: 'See Movigo' },
  { value: '81%', unit: 'of calls resolved', text: 'By my voice agent, without a person. 1,200+ calls at Movigo.', to: '/experience', link: 'See my experience' },
  { value: '83.3%', unit: 'accuracy', text: 'Sensei’s next-day price targets, baseline 63.8%. 58 NSE stocks, cross-validated.', to: '/projects/sensei-ai', link: 'See Sensei' },
  { value: '18%', unit: 'more sales', text: 'On average, for the 12+ clients I served at Kangaroo Software.', to: '/experience', link: 'See my experience' },
];

const RESULTS_END = 0.7;

/** The gateway: a half circle of radius `a` around (x, y) standing on straight sides down to `base`. */
const arch = (x: number, y: number, a: number, base: number) => `M${x - a} ${base}V${y}A${a} ${a} 0 0 1 ${x + a} ${y}V${base}`;

export default function ResultsGate({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const under = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const wall = useRef<SVGPathElement>(null);
  const frame = useRef<SVGGElement>(null);
  const floor = useRef<SVGPathElement>(null);
  const flaps = useRef<(SVGGElement | null)[]>([]);
  const lift = useRef<HTMLDivElement>(null);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const heads = useRef<(SVGPathElement | null)[]>([]);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  // The results take the first part of the scroll, closing and lifting the gate the rest.
  const draw = (whole: number) => {
    const p = clamp01(whole / RESULTS_END);
    const shut = seg(whole, 0.73, 0.85);
    const rise = seg(whole, 0.87, 1);
    const box = stage.current;
    if (!box || !back.current || !plate.current || !wall.current || !frame.current || !floor.current || !lift.current) return;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const wide = w >= 900;
    const list = cards.current[0]?.parentElement;
    const at = cards.current.map((c) => (c && list ? { x: list.offsetLeft + c.offsetLeft, y: list.offsetTop + c.offsetTop, w: c.offsetWidth, h: c.offsetHeight } : null));
    const x = w / 2;
    const rowTop = at[0] && at[1] ? Math.max(at[0].y + at[0].h, at[1].y + at[1].h) : h * 0.4;
    const rowLow = at[2] && at[3] ? Math.min(at[2].y, at[3].y) : h * 0.6;
    // Where the gate stops: a tall gateway between the two columns, or a small one between the two rows on a phone.
    const a1 = wide ? Math.min(w * 0.115, h * 0.2) : Math.min(w * 0.155, (rowLow - rowTop) * 0.3);
    const base1 = wide ? h * 0.9 : rowLow - 26;
    const y1 = wide ? h * 0.2 + a1 : rowTop + 26 + a1;

    const t = seg(p, 0, 0.5);
    // Wide enough at first that its round top clears the corners of the window.
    const a0 = Math.hypot(w / 2, h * 0.62) * 1.08;
    const a = a0 * Math.pow(a1 / a0, t);
    const y = mix(h * 0.62, y1, t);
    const base = mix(h * 1.35, base1, t);
    const shape = arch(x, y, a, base);
    wall.current.setAttribute('d', `M0 0H${w}V${h}H0Z${shape}Z`);
    // The stone band sits outside the opening. It is broader while the gate is near.
    const band = wide ? mix(58, 34, t) : mix(34, 20, t);
    const [stone, joints, inner, outer] = frame.current.children;
    for (const e of [stone, joints]) { e.setAttribute('d', arch(x, y, a + band / 2, base)); e.setAttribute('stroke-width', `${band}`); }
    inner.setAttribute('d', shape);
    outer.setAttribute('d', arch(x, y, a + band, base));
    floor.current.setAttribute('d', `M${x - a - (wide ? 70 : 34)} ${base}H${x + a + (wide ? 70 : 34)}`);
    floor.current.style.opacity = `${seg(p, 0.4, 0.5)}`;
    back.current.style.opacity = `${seg(p, 0.26, 0.48)}`;
    plate.current.style.width = `${a1 * 2 - (wide ? 40 : 14)}px`;
    plate.current.style.transform = `translate(${x}px, ${wide ? y1 + a1 * 0.1 : (y1 + base1) / 2 - a1 * 0.25}px) translate(-50%, -50%)`;
    plate.current.style.opacity = `${seg(p, 0.46, 0.56) * (1 - seg(whole, 0.72, 0.77))}`;
    // The flaps hang on the sides of the opening and swing in to meet in the middle.
    flaps.current.forEach((g, i) => {
      if (!g) return;
      const side = i ? 1 : -1;
      g.style.visibility = shut > 0 ? 'visible' : 'hidden';
      g.setAttribute('transform', `translate(${x + side * a1} ${base1}) skewY(${side * (1 - shut) * 14}) scale(${(-side * shut * a1) / 100} ${a1 / 100})`);
      const tall = ((base1 - y1) / a1) * 100;
      const [leaf, shade, ribs, ring] = g.children;
      const d = `M0 0V${-tall}A100 100 0 0 1 100 ${-tall - 100}V0Z`;
      leaf.setAttribute('d', d);
      shade.setAttribute('d', d);
      (shade as SVGElement).style.opacity = `${(1 - shut) * 0.7}`;
      ribs.setAttribute('d', `M16 -10V${-tall + 4}A84 84 0 0 1 90 ${-tall - 82}V-10ZM16 ${-tall * 0.34}H90M16 ${-tall * 0.72}H90`);
      ring.setAttribute('transform', `translate(80 ${-tall * 0.52})`);
    });
    back.current.toggleAttribute('data-dark', shut >= 1);
    lift.current.style.transform = `translateY(${-rise * 104}%)`;
    box.toggleAttribute('data-shut', p >= 0.5);

    at.forEach((c, i) => {
      const line = lines.current[i]; const head = heads.current[i]; const card = cards.current[i];
      if (!c || !line || !head || !card) return;
      const left = i % 2 === 0;
      const top = i < 2;
      const end = wide
        ? { x: left ? c.x + c.w + 26 : c.x - 26, y: c.y + c.h / 2 }
        : { x: c.x + c.w * (left ? 0.45 : 0.55), y: top ? c.y + c.h + 12 : c.y - 12 };
      // From the foot of the round part, or lower down the side, out of the stone band.
      const side = left ? -1 : 1;
      const out = a1 + (wide ? 34 : 20);
      const sx = x + side * out;
      const sy = wide ? (top ? y1 : mix(y1, base1, 0.5)) : mix(y1, base1, top ? 0.2 : 0.6);
      line.setAttribute('d', wide ? `M${sx} ${sy}C${mix(sx, end.x, 0.55)} ${sy} ${mix(sx, end.x, 0.4)} ${end.y} ${end.x} ${end.y}` : `M${sx} ${sy}Q${end.x} ${sy} ${end.x} ${end.y}`);
      const go = seg(p, 0.55 + i * 0.055, 0.67 + i * 0.055);
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len * go} ${len + 1}`;
      const tip = line.getPointAtLength(len * go);
      const tail = line.getPointAtLength(Math.max(0, len * go - 6));
      const lean = go > 0.05 ? (Math.atan2(tip.y - tail.y, tip.x - tail.x) * 180) / Math.PI : left ? 180 : 0;
      head.setAttribute('transform', `translate(${tip.x} ${tip.y}) rotate(${lean})`);
      head.style.opacity = line.style.opacity = go > 0.02 ? '1' : '0';
      const show = seg(p, 0.63 + i * 0.055, 0.73 + i * 0.055);
      card.style.opacity = `${show}`;
      card.style.transform = `translate(${wide ? (left ? 1 : -1) * 28 * (1 - show) : 0}px, ${wide ? 0 : (top ? 1 : -1) * 20 * (1 - show)}px)`;
    });
  };

  useScrollScene(track, draw, !reduced);
  useEffect(() => {
    if (!reduced) return;
    const still = () => draw(RESULTS_END);
    still();
    window.addEventListener('resize', still);
    return () => window.removeEventListener('resize', still);
  }, [reduced]);

  // The section underneath holds still from the moment its end is on screen.
  useEffect(() => {
    const el = under.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty('--under', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Tabbing to a result plays the scene to its end, so the focused link is visible.
  const reveal = () => {
    const el = track.current;
    if (!el || reduced) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    const end = start + (el.offsetHeight - window.innerHeight) * RESULTS_END;
    if (Math.abs(end - window.scrollY) > window.innerHeight * 0.25) window.scrollTo({ top: end, behavior: 'instant' });
  };

  return (
    <div className="gate-wrap" data-still={reduced || undefined}>
      <div ref={under} className="gate-under">{children}</div>
      <section ref={track} id="results" data-section="results" aria-labelledby="results-title" className="gate-track">
        <div ref={stage} className="gate-stage">
          <div ref={back} className="gate-back" aria-hidden />
          <div ref={lift} className="gate-lift">
          <svg className="gate-art" aria-hidden>
            {[0, 1].map((i) => (
              <g key={i} ref={(el) => { flaps.current[i] = el; }} className="gate-flap" style={{ visibility: 'hidden' }}>
                <path className="gate-leaf" /><path className="gate-shade" /><path className="gate-ribs" />
                <g><circle r="3" className="gate-stud" /><circle cy="8" r="7" className="gate-ring" /></g>
              </g>
            ))}
            <path ref={wall} className="gate-wall" fillRule="evenodd" />
            <g ref={frame} className="gate-frame">
              <path className="gate-band" /><path className="gate-joints" /><path className="gate-edge" /><path className="gate-edge" />
            </g>
            <path ref={floor} className="gate-floor" style={{ opacity: 0 }} />
            {RESULTS.map((r, i) => (
              <g key={r.value} className="gate-arrow">
                <path ref={(el) => { lines.current[i] = el; }} style={{ opacity: 0 }} />
                <path ref={(el) => { heads.current[i] = el; }} style={{ opacity: 0 }} d="M-13 -8L0 0L-13 8" />
              </g>
            ))}
          </svg>
          <div ref={plate} className="gate-plate"><h2 id="results-title">My top results</h2></div>
          <ul className="gate-results shell" onFocus={reveal}>
            {RESULTS.map((r, i) => (
              <li key={r.value} ref={(el) => { cards.current[i] = el; }}>
                <p className="gate-value">{r.value} <span>{r.unit}</span></p>
                <p className="gate-text">{r.text}</p>
                <Link to={r.to} className="gate-link">{r.link}</Link>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
