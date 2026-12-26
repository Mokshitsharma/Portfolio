import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroPhoto, profile } from '../../data/profile';
import { aboutRoles } from '../../data/home';
import { mix, seg, useReducedMotion, useScrollScene } from '../../hooks/useScrollScene';
import { openAssistant } from '../../agent/bus';
import Snow from './Snow';

// The opening, in one pinned scene driven by scroll:
//   0.00-0.18  Name, a card that flips through my four roles, my photo standing at the bottom centre.
//   0.18-0.50  The name lifts away; the photo steps back and dims.
//   0.50-1.00  A line points the way to the doors below.
// Styles are written straight to the elements each frame. With reduced motion the scene is laid out still.

const ROLES = aboutRoles.map((r) => r.title);

// What I work on, set beside the photo on wide screens.
const NOTES = [
  { title: 'Agentic AI', text: 'Tools over MCP and LangGraph, a person approving the risky step' },
  { title: 'Machine learning', text: 'Evaluated on data the model has not seen' },
  { title: 'Systems', text: 'Movigo’s backend, built from zero' },
];

function FlipRoles({ still }: { still: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (still) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % ROLES.length), 2400);
    return () => window.clearInterval(t);
  }, [still]);
  const article = /^[AEIOU]/i.test(ROLES[i]) ? 'an' : 'a';
  return (
    <>
      {article}{' '}
      <span className="flip" aria-live="polite">
        <span className="flip-rings" aria-hidden />
        <span key={i} className="flip-card">{ROLES[i]}</span>
      </span>
    </>
  );
}

export default function CinemaStory() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLDivElement>(null);
  const cap2 = useRef<HTMLDivElement>(null);

  useScrollScene(section, (p) => {
    const set = (el: HTMLElement | null, css: Partial<CSSStyleDeclaration>) => { if (el) Object.assign(el.style, css); };
    const lift = seg(p, 0.14, 0.32);
    set(intro.current, { opacity: String(1 - lift), transform: `translateY(${-lift * 60}px)` });
    const move = seg(p, 0.18, 0.48);
    // Short phones start with the photo partly below the fold; it rises into view as the introduction lifts.
    const below = me.current ? Math.max(0, me.current.offsetTop + me.current.offsetHeight - innerHeight) : 0;
    set(me.current, {
      transform: `translateY(${-below * lift}px) scale(${mix(1, 0.9, move)})`,
      opacity: String(mix(1, 0.3, seg(p, 0.3, 0.55))),
      filter: `grayscale(${seg(p, 0.3, 0.5)})`,
    });
    const c2 = seg(p, 0.5, 0.64);
    set(cap2.current, { opacity: String(c2), transform: `translateY(${(1 - c2) * 16}px)` });
  }, !reduced);

  const introBlock = (
    <>
      <div className="cine-head">
        <p className="label text-brass">{profile.location}</p>
        <h1 id="hero-title" className="cine-name">Hi, I’m <span>Mokshit.</span></h1>
        <p className="cine-iam">I am <FlipRoles still={reduced} /></p>
        <p className="cine-line">I build AI agents and machine learning systems, and test them on data they have never seen.</p>
        <div className="cine-acts">
          <a href="#doors" className="pill pill-solid">Explore my work</a>
          <button type="button" className="pill" onClick={() => openAssistant()}>Ask my AI</button>
        </div>
      </div>
      <ul className="cine-notes">
        {NOTES.map((n) => (
          <li key={n.title}>
            <span className="block font-sans text-[1rem] font-semibold text-charcoal">{n.title}</span>
            <span className="mt-1 block font-sans text-[0.875rem] leading-[1.45] text-slate">{n.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
  const photo = <img src={heroPhoto.src} alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} fetchPriority="high" />;

  if (reduced) {
    return (
      <section id="intro" data-section="about" aria-labelledby="hero-title" className="cine relative pb-20">
        <div className="cine-stage relative min-h-[100svh] overflow-hidden">
          <div className="cine-glow" aria-hidden />
        <Snow still={reduced} />
          <div className="cine-intro shell">{introBlock}</div>
          <div className="cine-me">{photo}</div>
        </div>
        <p className="shell mt-16 text-[1.25rem] text-charcoal">Everything I have built is behind the doors below.</p>
      </section>
    );
  }

  return (
    <section id="intro" ref={section} data-section="about" aria-labelledby="hero-title" className="cine relative h-[260vh]">
      <div className="cine-stage sticky top-0 h-[100svh] overflow-hidden">
        <div className="cine-glow" aria-hidden />
        <Snow still={reduced} />
        <div ref={intro} className="cine-intro shell">{introBlock}</div>

        <div ref={me} className="cine-me"><div className="cine-pop">{photo}</div></div>

        <div ref={cap2} className="cine-cap shell">
          <p className="cine-cap-big">Everything I have built is behind a door.</p>
          <p className="mt-3 max-w-[26rem] text-[1.0625rem] text-charcoal/75">Projects, experience, education, skills, certifications and achievements, one room each. <Link to="/projects" className="link text-brass">Or go straight to the projects.</Link></p>
        </div>
      </div>
    </section>
  );
}
