import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { currentRole, formatMonth, formatRange, internships, mainRole, roles } from '../data/experience';
import { projectBySlug } from '../data/projects';
import type { Role } from '../data/types';
import { Links, PageHeader } from '../components/ui';
import { Timeline } from '../components/home/Evidence';

function TitleRoute() {
  const titles = mainRole.titles!;
  return (
    <ol className="relative grid gap-6 sm:grid-cols-3 sm:gap-0">
      <span className="absolute left-[0.55rem] top-3 bottom-3 w-[2px] bg-brass/70 sm:left-0 sm:right-[30%] sm:top-[0.55rem] sm:bottom-auto sm:h-[2px] sm:w-auto" aria-hidden />
      {titles.map((t, i) => (
        <li key={t.title} className="relative pl-10 sm:pl-0 sm:pr-6">
          <span
            className={`absolute left-0 top-0 inline-block h-[1.2rem] w-[1.2rem] border-[3px] border-brass sm:static ${i === titles.length - 1 ? 'bg-brass' : 'rounded-full bg-ivory'}`}
            aria-hidden
          />
          <p className="label mt-0 text-slate sm:mt-4">From {formatMonth(t.from)}</p>
          <p className="headline mt-1 text-2xl text-charcoal">{t.title}</p>
        </li>
      ))}
    </ol>
  );
}

function InternshipRow({ r }: { r: Role }) {
  return (
    <li className="grid gap-x-8 gap-y-2 border-b border-seam py-6 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,14rem)]">
      <p className="label pt-1 text-slate">{formatRange(r.start, r.end)}</p>
      <div>
        <h3 className="headline text-[1.6rem]">{r.title}</h3>
        <p className="ui mt-1 font-semibold">{r.org}{r.place ? `, ${r.place}` : ''}</p>
        <p className="ui mt-1 text-slate">{[r.type, r.terms].filter(Boolean).join('. ')}</p>
        {r.summary && <p className="mt-3 max-w-xl">{r.summary}</p>}
      </div>
      <div>{r.proof ? <Links links={r.proof} /> : null}</div>
    </li>
  );
}

export default function Experience() {
  const byYear = new Map<string, Role[]>();
  internships.forEach((r) => {
    const y = r.start.slice(0, 4);
    byYear.set(y, [...(byYear.get(y) ?? []), r]);
  });

  return (
    <>
      <PageHeader title="Experience">
        <p>
          AI/ML Engineer at Astrapse Labs since December 2026. Before that, eight months as Founding Engineer at Movigo, and internships in data science and AI. Dates for earlier roles follow each offer letter or certificate.
        </p>
      </PageHeader>

      <section aria-labelledby="current-role" className="plate border-b border-seam">
        <div className="shell grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
          <div className="lg:sticky lg:top-16 lg:self-start">
            <p className="label text-brass">{formatRange(currentRole.start, currentRole.end)}</p>
            <h2 id="current-role" className="display mt-4 text-[clamp(2.75rem,6vw,5rem)]">{currentRole.title}</h2>
            <p className="headline mt-3 text-2xl text-slate">{currentRole.org}, {currentRole.place}</p>
          </div>
          <div>
            <h3 className="label text-slate">What I built</h3>
            {currentRole.workGroups!.map((g, i, all) => {
              const from = all.slice(0, i).reduce((sum, x) => sum + x.count, 0);
              return (
                <div key={g.title} className="mt-8 first-of-type:mt-4">
                  <h4 className="headline text-2xl text-charcoal">
                    {g.href ? <a href={g.href} target="_blank" rel="noopener noreferrer" className="link">{g.title}<span className="sr-only"> (opens in a new tab)</span></a> : g.title}
                  </h4>
                  <p className="ui mt-1 text-slate">{g.line}</p>
                  <ul className="mt-3 divide-y divide-seam border-y border-seam">
                    {currentRole.work!.slice(from, from + g.count).map((w, n) => <li key={w} className="ui py-3 text-[1.0625rem] text-charcoal"><strong className="font-semibold">{currentRole.workAreas![from + n]}. </strong>{w}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="main-role" className="plate">
        <div className="shell grid gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="label text-brass">{formatRange(mainRole.start, mainRole.end)}, {mainRole.place}</p>
            <h2 id="main-role" className="display mt-4 text-[clamp(2.75rem,6vw,5rem)]">{mainRole.title}</h2>
            <p className="headline mt-3 text-2xl text-slate">{mainRole.org}</p>
            <div className="mt-12"><TitleRoute /></div>
            <p className="mt-12 max-w-2xl font-sans text-lg leading-relaxed text-charcoal">{mainRole.summary}</p>
          </div>
          <div className="lg:pt-16">
            <h3 className="label text-slate">What I built</h3>
            <ul className="mt-4 divide-y divide-seam border-y border-seam">
              {mainRole.work!.map((w, n) => <li key={w} className="ui py-3 text-[1.0625rem] text-charcoal"><strong className="font-semibold">{mainRole.workAreas![n]}. </strong>{w}</li>)}
            </ul>
            <h3 className="label mt-10 text-slate">Read more</h3>
            <ul className="mt-3 space-y-2">
              {mainRole.projects!.map((s) => {
                const p = projectBySlug(s)!;
                const to = p.caseStudy ? `/projects/${s}` : `/projects?q=${encodeURIComponent(p.name)}`;
                return (
                  <li key={s}>
                    <Link to={to} className="ui inline-flex items-center gap-2 font-semibold text-charcoal"><span className="link">{p.name}</span><ArrowUpRight size={16} aria-hidden /></Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="timeline" className="border-y border-seam bg-limestone">
        <div className="shell py-16 md:py-20">
          <h2 id="timeline" className="headline text-[clamp(2rem,4vw,3rem)]">Every role on one timeline</h2>
          <div className="mt-10"><Timeline roles={roles} /></div>
        </div>
      </section>

      <section aria-labelledby="internships">
        <div className="shell py-16 md:py-24">
          <h2 id="internships" className="headline text-[clamp(2rem,4vw,3rem)]">Internships</h2>
          <p className="lede mt-3 max-w-2xl text-slate">Linked documents are the copies the organisations issued.</p>
          {[...byYear.entries()].map(([year, list]) => (
            <div key={year} className="mt-14 grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)]">
              <h3 className="display text-6xl text-slate/60 lg:sticky lg:top-16 lg:self-start">{year}</h3>
              <ul className="border-t border-slate/60">{list.map((r) => <InternshipRow key={r.id} r={r} />)}</ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
