import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { clamp01, seg, useReducedMotion, useScrollScene } from '../../hooks/useScrollScene';
import type { Act } from '../../data/showcase';
import ProjectArt from './ProjectArt';

// A black stage lit from the left and the right. One project stands in the light at a time: its poster, then its
// name, tag line and links. Scrolling sends it off to the left and brings the next one in from the right. With
// `list`, the names of all the projects stay on screen, in one row when there are few and split to the left and right
// of the stage when there are many; choosing a name scrolls to it. With reduced motion the projects are a plain grid.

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
  const nowRef = useRef(0);
  const [now, setNow] = useState(0);
  const lead = opening ? 70 : 0; // the lights come on before the first project
  const span = lead + acts.length * STEP;

  useScrollScene(track, (p) => {
    const box = stage.current;
    if (!box) return;
    const at = p * span;
    const lit = opening ? seg(at, 0, 34) : 1;
    const enter = opening ? seg(at, 26, lead) : 1;
    const f = Math.min(acts.length - 0.001, Math.max(0, (at - lead) / STEP));
    const k = Math.floor(f);
    // Each project rests in the light, then they change places.
    const pos = k === acts.length - 1 ? k : k + seg(f - k, 0.5, 1);
    box.style.setProperty('--lit', `${lit}`);
    // The beams follow the project that is leaving and swing back for the next one.
    box.style.setProperty('--swing', `${Math.sin((pos - Math.floor(pos)) * Math.PI).toFixed(3)}`);
    slides.current.forEach((el, i) => {
      if (!el) return;
      const d = i - pos;
      const off = Math.abs(d) >= 0.999;
      el.style.visibility = off || enter <= 0 ? 'hidden' : 'visible';
      if (off) return;
      el.style.transform = `translate3d(${d * 100}%, ${(1 - enter) * 60}%, 0) rotate(${d * 5}deg) scale(${1 - Math.abs(d) * 0.18})`;
      el.style.opacity = `${enter * clamp01(1.5 - Math.abs(d) * 1.5)}`;
    });
    const n = Math.round(pos);
    if (n !== nowRef.current) { nowRef.current = n; setNow(n); }
  }, !reduced);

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
            <article key={a.slug} ref={(el) => { slides.current[i] = el; }} className="spot-slide" style={{ visibility: i || opening ? 'hidden' : undefined }}>
              <div className="spot-card"><ProjectArt slug={a.slug} /></div>
              <h4>{a.name}</h4>
              <p className="spot-tag">{a.tag}</p>
              <p className="spot-line">{a.line}</p>
              <p className="spot-links">
                {a.links.slice(0, 3).map((l, n) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={n ? 'spot-btn' : 'spot-btn is-main'}>{l.label}<span className="sr-only"> of {a.name}, opens in a new tab</span></a>)}
                {a.page && <Link to={a.page} className={a.links.length ? 'spot-btn' : 'spot-btn is-main'}>How it works<span className="sr-only">: {a.name}</span></Link>}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
