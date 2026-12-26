import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { clamp01, seg, useReducedMotion, useScrollScene } from '../../hooks/useScrollScene';
import type { Act } from '../../data/showcase';

// A black stage lit from the left and the right, with three framed screens on it: the project in the light, and its two
// neighbours tilted at the sides. Scrolling moves everything one place to the left; the row goes round in a circle,
// so both sides are always filled. Below the middle poster are the name, tag line and links. With `list`, the names
// of all the projects stay on screen, in one row when there are few and split to the left and right of the stage
// when there are many; choosing a name, or a side poster, scrolls to it. With reduced motion the projects are a grid.

const STEP = 52; // scroll per project, in svh

function Names({ acts, now, from, go }: { acts: Act[]; now: number; from: number; go: (i: number) => void }) {
  return (
    <ul>
      {acts.map((a, i) => (
        <li key={a.slug}><button type="button" aria-current={now === from + i || undefined} onClick={() => go(from + i)}>{a.name}</button></li>
      ))}
    </ul>
  );
}

export default function Spotlight({ id, section, title, acts, list = false, opening = false, children }: { id: string; section: string; title: ReactNode; acts: Act[]; list?: boolean; opening?: boolean; children?: ReactNode }) {
  const reduced = useReducedMotion();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const nowRef = useRef(0);
  const [now, setNow] = useState(0);
  const lead = opening ? 55 : 0; // the lights come on before the first project
  const span = lead + acts.length * STEP;

  useScrollScene(track, (p) => {
    const box = stage.current;
    if (!box) return;
    const at = p * span;
    const lit = opening ? seg(at, 0, 34) : 1;
    const enter = opening ? seg(at, 20, lead) : 1;
    const f = Math.min(acts.length - 0.001, Math.max(0, (at - lead) / STEP));
    const k = Math.floor(f);
    // Each project rests in the light, then they change places.
    const pos = k === acts.length - 1 ? k : k + seg(f - k, 0.5, 1);
    box.style.setProperty('--lit', `${lit}`);
    // The beams follow the project that is leaving and swing back for the next one.
    box.style.setProperty('--swing', `${Math.sin((pos - Math.floor(pos)) * Math.PI).toFixed(3)}`);
    const total = acts.length;
    const wide = box.clientWidth >= 900;
    const size = cards.current[0]?.offsetWidth ?? 0;
    cards.current.forEach((card, i) => {
      const text = texts.current[i];
      if (!card || !text) return;
      const d = ((((i - pos + total / 2) % total) + total) % total) - total / 2; // places from the middle, round the circle
      const far = Math.abs(d);
      const near = Math.min(1, far);
      // The side posters stand back, turned towards the middle; at first they are folded behind it.
      const x = Math.sign(d) * (near * (wide ? 0.86 : 0.8) + Math.max(0, far - 1) * 0.5) * size * enter;
      card.style.transform = `translate3d(${x}px, ${near * size * 0.03}px, ${-near * size * 0.34}px) rotateY(${-Math.sign(d) * near * (wide ? 38 : 32) * enter}deg) rotate(${Math.sign(d) * near * 4 * enter}deg)`;
      // The sides come out from behind the middle one, once it is there.
      const shown = clamp01((1.5 - far) * 2) * (far < 0.5 ? clamp01(enter * 1.6) : clamp01(enter * 2.4 - 1.2));
      card.style.opacity = `${shown}`;
      card.style.visibility = shown <= 0.01 ? 'hidden' : 'visible';
      (card.lastElementChild as HTMLElement).style.opacity = `${near * 0.45}`;
      // The light slides over the metal and the glass as the card turns, and its near edge shows.
      const turn = (Math.round(Math.sign(d) * near * 12) / 12).toString(); // in steps, so the metal is not redrawn every frame
      if (card.dataset.turn !== turn) { card.dataset.turn = turn; card.style.setProperty('--turn', turn); }
      // Each slide is its own layer, so the order is set on the slide.
      const slide = slides.current[i];
      if (slide) slide.style.zIndex = `${10 - Math.round(far * 4)}`;
      const read = clamp01(1 - far * 2.6) * enter;
      text.style.opacity = `${read}`;
      text.style.visibility = read <= 0.01 ? 'hidden' : 'visible';
      text.style.transform = `translateX(${d * 60}px)`;
    });
    const n = Math.round(pos);
    if (n !== nowRef.current) { nowRef.current = n; setNow(n); }
  }, !reduced);

  // The images start loading two screens before the stage arrives, so no frame is ever seen empty.
  const [soon, setSoon] = useState(false);
  useEffect(() => {
    if (!track.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSoon(true); io.disconnect(); } }, { rootMargin: '200% 0px' });
    io.observe(track.current);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    if (reduced) { slides.current[i]?.scrollIntoView(); return; }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((lead + (i + 0.22) * STEP) / 100) * window.innerHeight, behavior: 'smooth' });
  };
  const split = acts.length > 4;
  const half = Math.ceil(acts.length / 2);

  return (
    <section ref={track} id={id} data-section={section} aria-labelledby={`${id}-title`} className="spot" data-still={reduced || undefined} style={{ '--span': `${100 + span}svh` } as CSSProperties}>
      <div ref={stage} className="spot-stage" style={{ '--lit': opening ? 0 : 1 } as CSSProperties}>
        <div className="spot-lights" aria-hidden><i className="beam beam-l" /><i className="beam beam-r" /><i className="spot-floor" /></div>
        <header className="spot-head shell">
          <h3 id={`${id}-title`}>{title}</h3>
          {children}
          {list && (
            <nav aria-label="Projects in this group" className={split ? 'spot-names is-split' : 'spot-names'}>
              <Names acts={split ? acts.slice(0, half) : acts} now={now} from={0} go={go} />
              {split && <Names acts={acts.slice(half)} now={now} from={half} go={go} />}
            </nav>
          )}
        </header>
        <div className="spot-slides">
          {acts.map((a, i) => (
            <article key={a.slug} ref={(el) => { slides.current[i] = el; }} className="spot-slide">
              <div ref={(el) => { cards.current[i] = el; }} className="spot-card" style={{ visibility: i || opening ? 'hidden' : undefined }} onClick={now === i || reduced ? undefined : () => go(i)}>
                <div className="spot-frame">
                  <img src={`/images/posters/${a.slug}.webp`} alt="" width={1280} height={720} loading={soon ? 'eager' : 'lazy'} decoding="async" />
                </div>
                <img className="spot-mirror" src={`/images/posters/mirror/${a.slug}.webp`} alt="" width={720} height={100} loading={soon ? 'eager' : 'lazy'} decoding="async" />
                <i className="spot-dim" aria-hidden />
              </div>
              <div ref={(el) => { texts.current[i] = el; }} className="spot-text" style={{ visibility: i || opening ? 'hidden' : undefined }}>
                <h4>{a.name}</h4>
                <p className="spot-tag">{a.tag}</p>
                <p className="spot-line">{a.line}</p>
                <p className="spot-links">
                  {a.links.map((l, n) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={n ? 'spot-btn' : 'spot-btn is-main'}>{l.label}<span className="sr-only"> for {a.name}, opens in a new tab</span></a>)}
                  {a.page && <Link to={a.page} className={a.links.length ? 'spot-btn is-quiet' : 'spot-btn is-main'}>How it works<span className="sr-only">: {a.name}</span></Link>}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
