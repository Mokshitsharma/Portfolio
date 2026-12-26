import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { Bot, BrainCircuit, Layers, MessagesSquare, Mic } from 'lucide-react';
import { projects } from '../../data/projects';
import { showcase, topActs, type Act } from '../../data/showcase';
import Spotlight from './Spotlight';

// The projects part of the home page: five top projects under the spotlights, then one screen with every project
// name, in five groups. Pointing at a name (or reaching it with the keyboard) shows a preview of the project beside
// it. Phones have no pointer to hover with, so there each name has its picture next to it.

const ICONS = { agents: Bot, voice: Mic, llm: MessagesSquare, ml: BrainCircuit, systems: Layers } as const;
const WIDE = 384; // the preview's width in pixels

interface Peek { act: Act; el: HTMLElement; x: number; y: number }

function Name({ a, show, hide }: { a: Act; show: (a: Act, el: HTMLElement) => void; hide: () => void }) {
  const on = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => { if (e.pointerType === 'mouse') show(a, e.currentTarget); },
    onPointerLeave: hide,
    onFocus: (e: FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(':focus-visible')) show(a, e.currentTarget); },
    onBlur: hide,
  };
  const inside = <><img src={`/images/posters/${a.slug}.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" /><span>{a.name}</span></>;
  return a.page
    ? <Link to={a.page} {...on}>{inside}</Link>
    : <a href={a.links[0].href} target="_blank" rel="noopener noreferrer" {...on}>{inside}<span className="sr-only">, opens in a new tab</span></a>;
}

export default function ProjectShow() {
  const [peek, setPeek] = useState<Peek | null>(null);
  const box = useRef<HTMLDivElement>(null);

  const show = (act: Act, el: HTMLElement) => {
    if (window.innerWidth < 900) return;
    const r = el.getBoundingClientRect();
    const tall = Math.max(360, box.current?.offsetHeight ?? 0); // empty before its first use
    // Beside the name: on its right where there is room, else on its left.
    const right = r.right + 16 + WIDE < window.innerWidth;
    setPeek({ act, el, x: right ? r.right + 16 : r.left - WIDE - 16, y: Math.min(window.innerHeight - tall - 16, Math.max(88, r.top + r.height / 2 - tall / 2)) });
  };
  const hide = () => setPeek(null);

  useEffect(() => {
    if (!peek) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    // Moving through the names with the keyboard scrolls the page: the preview stays with the focused name.
    const move = () => (peek.el.matches(':focus-visible') ? show(peek.act, peek.el) : hide());
    window.addEventListener('scroll', move, { passive: true });
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('scroll', move); window.removeEventListener('keydown', key); };
  }, [peek]);

  return (
    <div className="show">
      <Spotlight id="top-projects" section="top-projects" title="My top projects" acts={topActs} opening />
      <section id="projects" data-section="projects" aria-labelledby="projects-title" className="show-title">
        <div className="shell">
          <h2 id="projects-title">Projects</h2>
          <div className="show-intro">
            <p>Things I built because I wanted them to exist.</p>
            <p className="show-more">
              <Link to="/projects">See all {projects.length} projects</Link>
              <a href="https://github.com/Mokshitsharma" target="_blank" rel="noopener noreferrer">View all on GitHub</a>
            </p>
          </div>
          <ul className="show-tiles">
            {showcase.map((c) => {
              const Icon = ICONS[c.id as keyof typeof ICONS];
              return (
                <li key={c.id}>
                  <Icon aria-hidden size={26} strokeWidth={1.6} />
                  <h3>{c.title}</h3>
                  <p>{c.note}</p>
                  <ul className="show-names">{c.acts.map((a) => <li key={a.slug}><Name a={a} show={show} hide={hide} /></li>)}</ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <div ref={box} className="show-peek" aria-hidden data-on={peek ? '' : undefined} style={{ width: WIDE, left: peek?.x ?? 0, top: peek?.y ?? 0 }}>
        {peek && (
          <>
            <div className="spot-frame"><img src={`/images/posters/${peek.act.slug}.webp`} alt="" width={1280} height={720} /></div>
            <p className="show-peek-name">{peek.act.name}</p>
            <p className="show-peek-tag">{peek.act.tag}</p>
            <p>{peek.act.line}</p>
          </>
        )}
      </div>
    </div>
  );
}
