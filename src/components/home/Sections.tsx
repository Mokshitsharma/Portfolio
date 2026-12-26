import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { credentials, education, profile } from '../../data/profile';
import { personal, socials, testimonials } from '../../data/home';
import { openAssistant } from '../../agent/bus';
import { Seal } from '../records';

// Sections of the home page: certifications, testimonials, how I work, and the closing invitation. The skills have a file of their own (SkillFloor). Everything renders from src/data.

/* ---------------------------------------------------------------- Certifications */
// Eight metal plates on one wall: seven credentials and the degree. A plate leans towards the pointer and the light
// slides across its glass.
function Plate({ children, brass = false }: { children: ReactNode; brass?: boolean }) {
  const lean = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse') return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    e.currentTarget.style.cssText = `--ry:${(x * 14).toFixed(1)}deg;--rx:${(-y * 12).toFixed(1)}deg;--gx:${(x * 100).toFixed(0)}%`;
  };
  return (
    <li className="cert" onPointerMove={lean} onPointerLeave={(e) => { e.currentTarget.style.cssText = ''; }}>
      <div className={brass ? 'frame-wood is-brass' : 'frame-wood'}><div className="paper">{children}</div></div>
    </li>
  );
}

export function Certifications() {
  return (
    <section id="certifications" data-section="certifications" aria-labelledby="certifications-title" className="cert-wall">
      <div className="shell">
        <div className="stage-head">
          <h2 id="certifications-title" className="stage-title">Certifications</h2>
          <Link to="/achievements" className="show-peek-link">Every credential and achievement</Link>
        </div>
        <ul className="certs">
          <Plate brass>
            <p className="paper-by">Degree, {education.years}</p>
            <h3 className="paper-title">{education.degree}</h3>
            <p className="paper-foot"><span>{education.school}. {education.grade}.</span></p>
          </Plate>
          {credentials.map((c) => (
            <Plate key={c.title}>
              <Seal />
              <p className="paper-by">{c.issuer}</p>
              <h3 className="paper-title">{c.title}</h3>
              {!c.href && <p className="paper-about">{c.about}</p>}
              <p className="paper-foot">
                <span>{c.date}</span>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer">View credential<ArrowUpRight size={14} aria-hidden /><span className="sr-only"> for {c.title} (opens in a new tab)</span></a>
                )}
              </p>
            </Plate>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 7. Testimonials */
// Hidden until genuine, approved quotes exist. In development only, a marked placeholder shows where they go.
export function Testimonials() {
  if (!testimonials.length) {
    if (!import.meta.env.DEV) return null;
    return (
      <section data-section="testimonials" className="border-t border-dashed border-held py-12">
        <div className="shell"><p className="ui text-held">Development only: the testimonials section appears here once real, approved quotes are added to src/data/home.ts. It is not rendered in production.</p></div>
      </section>
    );
  }
  return (
    <section id="testimonials" data-section="testimonials" aria-labelledby="testimonials-title" className="border-t border-seam py-24">
      <div className="shell">
        <h2 id="testimonials-title" className="stage-title">What people say</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} className="border border-seam bg-white p-7">
              <blockquote className="text-[1.125rem] leading-[1.6]">“{t.quote}”</blockquote>
              <p className="ui mt-4 font-semibold">{t.name}</p>
              <p className="fine text-slate">{t.role}, {t.org}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- How I work */
// My own words on building a product, set large. Each sentence lights up as it reaches the middle of the screen.
const sentences = personal.approach.split(/(?<=[.;])\s+/);

export function KnowMore() {
  const lines = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.target as HTMLElement).toggleAttribute('data-lit', e.isIntersecting || e.boundingClientRect.top < 0)), { rootMargin: '0px 0px -34% 0px' });
    lines.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="more" data-section="more" aria-labelledby="more-title" className="words">
      <div className="shell">
        <h2 id="more-title" className="stage-title">How I build</h2>
        <p className="words-text">{sentences.map((t, i) => <span key={t} ref={(el) => { lines.current[i] = el; }}>{t} </span>)}</p>
        <dl className="words-more">
          <div><dt>How I learn</dt><dd>{personal.learning}</dd></div>
          <div><dt>What I enjoy building</dt><dd>{personal.building}</dd></div>
          <div><dt>Outside engineering</dt><dd>{personal.interests}</dd></div>
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- The closing invitation */
export function Finale() {
  return (
    <section id="contact" data-section="contact" aria-labelledby="contact-title" className="finale">
      <div className="spot-lights" aria-hidden><i className="beam beam-l" /><i className="beam beam-r" /><i className="spot-floor" /></div>
      <div className="shell finale-in">
        <p className="finale-open"><span className="call-dot" aria-hidden />{profile.availability}</p>
        <h2 id="contact-title" className="stage-title">Got a project? Let’s build it together.</h2>
        <p className="finale-text">A job, an internship, a freelance build or a collaboration. Tell me what you are working on and I reply by email.</p>
        <div className="finale-do">
          <Link to="/contact" className="spot-btn is-main">Start a conversation</Link>
          <a href={`mailto:${profile.email}`} className="spot-btn">{profile.email}</a>
          <button type="button" className="spot-btn" onClick={() => openAssistant('What kind of roles is he open to?')}>Ask my AI first</button>
        </div>
      </div>
      <ul className="shell finale-links" aria-label="Profiles">
        {socials.filter((x) => x.href.startsWith('http')).map((x) => (
          <li key={x.label}><a href={x.href} target="_blank" rel="noopener noreferrer">{x.label}<ArrowUpRight size={15} aria-hidden /><span className="sr-only"> (opens in a new tab)</span></a></li>
        ))}
      </ul>
    </section>
  );
}
