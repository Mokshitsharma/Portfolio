import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { currentAreas, currentRole, formatRange, internships, mainRole } from '../../data/experience';
import type { ExternalLink } from '../../data/types';
import { education } from '../../data/profile';

// "Let's go back in time": the job, the internships and the degree, newest first. A large year on the left counts
// back as each entry on the right reaches the middle of the screen, with the entry's dates and a progress line.
// A short internship shows only its title, with an "i" button that opens what was done there.

interface Stop { key: string; year: string; when: string; title: string; org: string; points: string[]; areas?: string[]; href?: string; short?: boolean; proof?: ExternalLink[] }

const stops: Stop[] = [
  {
    key: currentRole.id, year: currentRole.start.slice(0, 4), when: formatRange(currentRole.start, currentRole.end),
    title: currentRole.title, org: `${currentRole.org}, ${currentRole.place}`, points: currentRole.work ?? [], areas: currentAreas,
  },
  {
    key: mainRole.id, year: mainRole.start.slice(0, 4), when: formatRange(mainRole.start, mainRole.end),
    title: mainRole.title, org: `${mainRole.org}, ${mainRole.place}`, points: mainRole.work ?? [], areas: mainRole.workAreas, href: '/projects/logistics-marketplace',
  },
  ...internships
    .filter((r) => r.summary || r.terms || r.proof)
    .map((r) => ({ key: r.id, year: r.start.slice(0, 4), when: formatRange(r.start, r.end), title: r.title, org: r.org, points: r.work ?? [], areas: r.workAreas, short: r.id !== 'E03', proof: r.proof })),
  {
    key: 'education', year: education.years.slice(0, 4), when: education.years, title: education.degree,
    org: education.school, points: [`${education.grade}.`],
  },
];

function Points({ x }: { x: Stop }) {
  return (
    <>
      {x.points.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {x.points.map((t, n) => (
            <li key={t} className="ui flex gap-2 text-charcoal/80">
              <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-charcoal/50" aria-hidden />
              <span>{x.areas && <strong className="font-semibold text-charcoal">{x.areas[n]}. </strong>}{t}</span>
            </li>
          ))}
        </ul>
      )}
      {x.proof?.map((p) => <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="ui mt-2 inline-flex min-h-11 items-center font-semibold text-charcoal"><span className="link">{p.label}</span><span className="sr-only">, opens in a new tab</span></a>)}
    </>
  );
}

export default function BackInTime() {
  const [at, setAt] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setAt(Number((e.target as HTMLElement).dataset.i));
    }, { rootMargin: '-45% 0px -50% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const s = stops[at];
  return (
    <section id="experience" data-section="experience" aria-labelledby="experience-title" className="time-section">
      <div className="shell grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="time-left">
          <div className="lg:sticky lg:top-[22vh]">
            <p className="ui text-charcoal/60">My story</p>
            <h2 id="experience-title" className="cine-h2 mt-2 !text-[clamp(2rem,3.6vw,3.2rem)]">Let’s go back in time.</h2>
            <p key={s.year} className="time-year" aria-hidden>{s.year}</p>
            <p className="ui mt-1 text-charcoal/70" aria-hidden>{s.when}</p>
            <div className="mt-4 flex items-center gap-3" aria-hidden>
              <span className="font-sans text-[0.8125rem] font-semibold tabular-nums text-charcoal/70">{String(at + 1).padStart(2, '0')} / {String(stops.length).padStart(2, '0')}</span>
              <span className="time-bar"><span style={{ width: `${((at + 1) / stops.length) * 100}%` }} /></span>
            </div>
            <Link to="/experience" className="pill mt-8 hidden lg:inline-flex">The full experience room</Link>
          </div>
        </div>
        <ol className="time-list">
          {stops.map((x, i) => (
            <li key={x.key} ref={(el) => { items.current[i] = el; }} data-i={i} data-on={i === at || undefined} data-short={x.short || undefined} className="time-item">
              <p className="font-sans text-[0.8125rem] font-semibold text-charcoal/60">{x.when}</p>
              <h3 className="mt-1 font-sans text-[1.3rem] font-semibold leading-tight text-charcoal">{x.title}</h3>
              <p className="ui text-brass">{x.org}</p>
              {x.short
                ? <details className="time-more"><summary><i aria-hidden>i</i>What I did<span className="sr-only"> as {x.title} at {x.org}</span></summary><Points x={x} /></details>
                : <Points x={x} />}
              {x.href && <Link to={x.href} className="ui mt-3 inline-block font-semibold text-charcoal"><span className="link">How the platform works</span></Link>}
            </li>
          ))}
        </ol>
        <Link to="/experience" className="pill justify-self-start lg:hidden">The full experience room</Link>
      </div>
    </section>
  );
}
