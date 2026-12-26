import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';
import { onOpenAssistant, openAssistant } from './bus';
import { ASSISTANT } from './config';
import { projectBySlug } from '../data/projects';
import NamanOrb from '../components/NamanOrb';
import { useReducedMotion } from '../hooks/useScrollScene';
import { remarksFor, type Remark } from './pet';

// Naman, the site's pet and the assistant's way in, on every page. It follows the visitor: at each new section or
// page it jumps to another spot at the edge of the window and makes a remark (pet.ts). Tapping it offers questions
// for the section in view; choosing one (or "Ask anything") opens the side panel with that question. "Hush" keeps
// it quiet and still for the rest of the visit. The panel's code loads on first open.
const Assistant = lazy(() => import('./Assistant'));

const SUGGEST: Record<string, string[]> = {
  about: ['What kind of engineer is Mokshit?', 'What are his main technical interests?', 'Which AI/ML projects best show his work?'],
  projects: ['Which projects demonstrate agentic AI?', 'What AI/ML projects has he built?', 'Which projects demonstrate data engineering?'],
  experience: ['What did he build at Movigo?', 'What were his responsibilities at Movigo?', 'What did he do in his internships?'],
  certifications: ['Which certifications has he completed?', 'What is his education?'],
  skills: ['What is his experience with RAG?', 'Which projects use LangGraph or MCP?', 'What experience does he have with voice AI?'],
  more: ['How does he approach building a product?', 'How does he learn new things?'],
  contact: ['How can I collaborate with him?', 'What kind of roles is he open to?'],
};

function useSection() {
  const { pathname } = useLocation();
  const [section, setSection] = useState('about');
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-section]')];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setSection((e.target as HTMLElement).dataset.section!);
    }, { rootMargin: '-45% 0px -45% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return section;
}

const HUSH_KEY = 'naman-hush';
const SPOTS = ['br', 'bl', 'mr'] as const;

/** Where Naman stands and what it is saying. A place has one or two remarks; each is said once, from a new spot. */
function usePet(pathname: string, section: string, present: boolean) {
  const [hushed, setHushed] = useState(false);
  const [spot, setSpot] = useState(0);
  const [remark, setRemark] = useState<Remark | null>(null);
  const said = useRef(new Set<string>());
  useEffect(() => { try { setHushed(sessionStorage.getItem(HUSH_KEY) === '1'); } catch { /* storage blocked: it may talk */ } }, []);
  useEffect(() => {
    setRemark(null);
    if (!present || hushed) return;
    const timers: number[] = [];
    // A short wait, so scrolling quickly past a section does not set it off.
    remarksFor(pathname, section).filter((x) => !said.current.has(x.text)).forEach((x, i) => {
      const at = 700 + i * 11000;
      timers.push(window.setTimeout(() => {
        said.current.add(x.text);
        // The contact card has its buttons on the left, so Naman keeps to the right there.
        setSpot((n) => (section === 'contact' && pathname === '/' ? 0 : (n + 1) % SPOTS.length));
        setRemark(x);
      }, at));
      timers.push(window.setTimeout(() => setRemark(null), at + 7500));
    });
    return () => timers.forEach(window.clearTimeout);
  }, [pathname, section, present, hushed]);
  const hush = () => {
    setHushed(true);
    setRemark(null);
    setSpot(0);
    try { sessionStorage.setItem(HUSH_KEY, '1'); } catch { /* fine */ }
  };
  return { spot: SPOTS[spot], remark, hush, quiet: () => setRemark(null) };
}

/** Carries the orb from its old spot to the new one in a hop. */
function useHop(orb: RefObject<HTMLButtonElement | null>, spot: string, present: boolean) {
  const reduced = useReducedMotion();
  const last = useRef<{ x: number; y: number } | null>(null);
  useLayoutEffect(() => {
    const el = orb.current;
    if (!el) { last.current = null; return; }
    const r = el.getBoundingClientRect();
    const from = last.current ?? (() => { const g = document.getElementById('hero-guide')?.getBoundingClientRect(); return g ? { x: g.left, y: Math.max(-90, g.top) } : null; })();
    last.current = { x: r.left, y: r.top };
    if (!from || reduced || (from.x === r.left && from.y === r.top)) return;
    const dx = from.x - r.left;
    const dy = from.y - r.top;
    el.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(1.1, 0.86)`, easing: 'cubic-bezier(.2,.6,.4,1)' },
      { transform: `translate(${dx * 0.5}px, ${Math.min(dy, 0) - 130}px) scale(0.94, 1.08)`, offset: 0.5, easing: 'cubic-bezier(.6,0,.8,.5)' },
      { transform: 'translate(0, 0) scale(1.12, 0.82)', offset: 0.86 },
      { transform: 'none' },
    ], { duration: 850 });
  }, [spot, present, reduced]);
}

export default function Launcher() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [question, setQuestion] = useState('');
  const opener = useRef<Element | null>(null);
  const { pathname } = useLocation();
  const section = useSection();

  useEffect(() => onOpenAssistant((q) => {
    opener.current = document.activeElement;
    setQuestion(q);
    setMenu(false);
    setOpen(true);
  }), []);

  useEffect(() => {
    document.documentElement.classList.toggle('assistant-open', open);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { if (open) close(); else setMenu(false); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => setMenu(false), [pathname]);

  // While the guide on the opening screen is in view, the orb in the corner stays away: one Naman at a time.
  const [guide, setGuide] = useState(false);
  useEffect(() => {
    setGuide(false);
    const el = document.getElementById('hero-guide');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setGuide(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  const present = !open && !guide;
  const { spot, remark, hush, quiet } = usePet(pathname, section, present && !menu);
  const orb = useRef<HTMLButtonElement>(null);
  useHop(orb, spot, present);

  function close() {
    setOpen(false);
    (opener.current as HTMLElement | null)?.focus?.();
  }

  const slug = pathname.match(/^\/projects\/([a-z0-9-]+)/)?.[1];
  const p = slug ? projectBySlug(slug) : undefined;
  const ideas = p
    ? [`Explain ${p.name}`, `How does the ${p.name} architecture work?`, 'What other projects belong to this category?']
    : SUGGEST[section] ?? SUGGEST.about;

  return (
    <>
      {present && (
        <div className="orb-dock" data-spot={spot} data-inner={pathname !== '/' || undefined}>
          {remark && !menu && (
            <div key={remark.text} className="guide-says pet-says">
              <b>Naman says</b>{remark.text}
              <button type="button" className="pet-hush" onClick={hush} aria-label="Hush: stop Naman’s remarks">Hush</button>
            </div>
          )}
          {menu && (
            <div className="orb-menu" role="dialog" aria-label={`${ASSISTANT.name}: suggested questions`}>
              <p className="fine text-slate">Ask {ASSISTANT.name} about this part of the site</p>
              <ul className="mt-2 space-y-1.5">
                {ideas.map((q) => (
                  <li key={q}><button type="button" className="orb-q" onClick={() => openAssistant(q)}>{q}</button></li>
                ))}
                <li><button type="button" className="orb-q font-semibold" onClick={() => openAssistant()}>Ask anything else</button></li>
              </ul>
            </div>
          )}
          <button ref={orb} type="button" className="orb-button" aria-expanded={menu} aria-label={menu ? 'Close suggested questions' : `${ASSISTANT.open}: suggested questions`} onClick={() => { quiet(); setMenu((m) => !m); }}>
            <NamanOrb mode={menu ? 'happy' : remark?.mode ?? 'waiting'} className="h-full w-full" />
          </button>
        </div>
      )}
      {open && (
        <Suspense fallback={null}>
          <Assistant key={question} initial={question} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
