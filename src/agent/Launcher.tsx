import { lazy, Suspense, useEffect, useRef, useState, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';
import { onOpenAssistant, openAssistant } from './bus';
import { ASSISTANT } from './config';
import { projectBySlug } from '../data/projects';
import NamanOrb from '../components/NamanOrb';
import { useReducedMotion } from '../hooks/useScrollScene';
import { remarksFor, type Remark } from './pet';
import { useGaze } from './useGaze';
import { useRoam } from './useRoam';

// Naman, the site's pet and the assistant's way in, on every page. It follows the visitor: it flies from section
// to section with the scroll (useRoam.ts) and makes a remark at each one (pet.ts). Tapping it offers questions
// for the section in view; choosing one (or "Ask anything") opens the side panel with that question. "Hush" keeps
// it quiet and still for the rest of the visit. The panel's code loads on first open.
const Assistant = lazy(() => import('./Assistant'));

const SUGGEST: Record<string, string[]> = {
  about: ['What kind of engineer is Mokshit?', 'What are his main technical interests?', 'Which projects best show his work?'],
  projects: ['Which projects demonstrate agentic AI?', 'What AI and ML projects has he built?', 'Which projects show his software engineering?'],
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
    // Two sections can share the middle (the gate closes over About), and then the later one is on top.
    const here = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) here.add(e.target); else here.delete(e.target);
      const top = els.filter((el) => here.has(el)).pop();
      if (top) setSection(top.dataset.section!);
    }, { rootMargin: '-45% 0px -45% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return section;
}

const isPhone = () => window.matchMedia('(max-width: 899px)').matches;

/** Does the bubble lie over text, a picture or something to press? */
function coversContent(bubble: Element, dock: Element) {
  const b = bubble.getBoundingClientRect();
  const hit = (r: DOMRect) => r.width > 0 && r.height > 0 && r.left < b.right + 4 && r.right > b.left - 4 && r.top < b.bottom + 4 && r.bottom > b.top - 4;
  if (b.left < 0 || b.top < 0 || b.right > window.innerWidth) return true;
  const range = document.createRange();
  for (const el of document.querySelectorAll('header *, main *, footer *, nav *')) {
    if (dock.contains(el) || !hit(el.getBoundingClientRect())) continue;
    if (el.matches('a, button, input, select, textarea, summary, img, video, svg[role="img"]')) return true;
    for (const n of el.childNodes) {
      if (n.nodeType !== Node.TEXT_NODE || !n.textContent?.trim()) continue;
      range.selectNodeContents(n);
      if ([...range.getClientRects()].some(hit)) return true;
    }
  }
  return false;
}

/** On a phone a remark shows only while it covers nothing, checked again as the page or Naman moves. */
function useClear(dock: RefObject<HTMLDivElement | null>, remark: Remark | null) {
  const [clear, setClear] = useState(false);
  useEffect(() => {
    setClear(false);
    if (!remark) return;
    const check = () => {
      const d = dock.current;
      const bubble = d?.querySelector('.pet-says');
      setClear(!isPhone() || (!!d && !!bubble && !d.hasAttribute('data-moving') && !coversContent(bubble, d)));
    };
    const hide = () => { if (isPhone()) setClear(false); };
    check();
    const timer = window.setInterval(check, 200);
    window.addEventListener('scroll', hide, { passive: true });
    return () => { window.clearInterval(timer); window.removeEventListener('scroll', hide); };
  }, [dock, remark]);
  return clear;
}

const HUSH_KEY = 'naman-hush';

/** What Naman is saying. A place has one or two remarks, and each is said once. */
function usePet(pathname: string, section: string, present: boolean) {
  const [hushed, setHushed] = useState(false);
  const [remark, setRemark] = useState<Remark | null>(null);
  const said = useRef(new Set<string>());
  useEffect(() => { try { setHushed(sessionStorage.getItem(HUSH_KEY) === '1'); } catch { /* storage blocked: it may talk */ } }, []);
  useEffect(() => {
    setRemark(null);
    // On a phone the results and the project shows fill the screen, so Naman says nothing over them.
    if (!present || hushed || section === 'skills' || (/^(results|top-projects|projects|experience|more|contact)/.test(section) && window.innerWidth < 900)) return;
    const timers: number[] = [];
    // A short wait, so scrolling quickly past a section does not set it off.
    remarksFor(pathname, section).filter((x) => !said.current.has(x.text)).forEach((x, i) => {
      const at = 700 + i * 11000;
      timers.push(window.setTimeout(() => {
        said.current.add(x.text);
        setRemark(x);
      }, at));
      timers.push(window.setTimeout(() => setRemark(null), at + (isPhone() ? 4000 : 7500)));
    });
    return () => timers.forEach(window.clearTimeout);
  }, [pathname, section, present, hushed]);
  const hush = () => {
    setHushed(true);
    setRemark(null);
    try { sessionStorage.setItem(HUSH_KEY, '1'); } catch { /* fine */ }
  };
  return { remark, hushed, hush, quiet: () => setRemark(null) };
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

  const dock = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const [out, setOut] = useState(false);
  const { remark, hushed, hush, quiet } = usePet(pathname, section, out && !open && !menu);
  const clear = useClear(dock, remark);
  // While Naman is still the guide on the opening screen, the travelling one stays hidden: one Naman at a time.
  const reduced = useReducedMotion();
  useGaze(!reduced);
  const flying = useRoam(dock, sky, { pathname, reduced, hushed, frozen: menu });
  useEffect(() => setOut(flying), [flying]);

  function close() {
    setOpen(false);
    (opener.current as HTMLElement | null)?.focus?.();
  }

  const slug = pathname.match(/^\/projects\/([a-z0-9-]+)/)?.[1];
  const p = slug ? projectBySlug(slug) : undefined;
  const ideas = p
    ? [`Explain ${p.name}`, `How does the ${p.name} architecture work?`, 'What other projects belong to this category?']
    : SUGGEST[section] ?? (section === 'top-projects' ? SUGGEST.projects : SUGGEST.about);

  return (
    <>
      <canvas ref={sky} className="orb-sky" aria-hidden />
      <div ref={dock} className="orb-dock" data-away={!out || open || undefined}>
          {remark && !menu && (
            <div key={remark.text} className="guide-says pet-says" data-wait={!clear || undefined}>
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
          <button type="button" className="orb-button" data-talk={!!remark || undefined} aria-expanded={menu} aria-label={menu ? 'Close suggested questions' : `${ASSISTANT.open}: suggested questions`} onClick={() => { quiet(); setMenu((m) => !m); }}>
            <NamanOrb mode={menu ? 'happy' : remark?.mode ?? 'waiting'} className="h-full w-full" />
          </button>
      </div>
      {open && (
        <Suspense fallback={null}>
          <Assistant key={question} initial={question} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
