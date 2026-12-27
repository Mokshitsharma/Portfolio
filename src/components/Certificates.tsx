import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { Detail, useDetail } from './Detail';
import { Seal } from './records';
import { projectHref } from './ui';
import { credentials, education } from '../data/profile';
import { hackathons } from '../data/achievements';
import { posterFor } from '../data/showcase';
import { projectBySlug } from '../data/projects';
import type { Credential, ExternalLink } from '../data/types';

// Every certificate in one wall of metal frames: the issued certificate itself where there is a copy, a dark glass
// plate where there is none, and the hackathon entries with a picture of what was built. A frame leans towards the
// pointer, and opens its record with the certificate at full size.

interface Frame { key: string; title: string; by: string; when?: string; about: string; thumb?: string; scan?: Credential['image']; href?: string; project?: string; links?: ExternalLink[]; brass?: boolean }

const frames: Frame[] = [
  ...hackathons.map((h) => ({ key: h.title, title: h.title, by: `Hackathon entry: ${projectBySlug(h.project)!.name}`, when: h.when, about: h.about, thumb: posterFor(h.project), project: h.project, links: projectBySlug(h.project)!.links })),
  ...credentials.map((c) => ({ key: c.title, title: c.title, by: c.issuer, when: c.date, about: c.about, scan: c.image, thumb: c.image?.src.replace('.webp', '-small.webp'), href: c.href })),
  { key: 'degree', title: education.degree, by: education.school, when: education.years, about: `${education.current}. ${education.grade}.`, brass: true },
];

const lean = (e: PointerEvent<HTMLLIElement>) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - 0.5;
  const y = (e.clientY - b.top) / b.height - 0.5;
  e.currentTarget.style.cssText = `--ry:${(x * 12).toFixed(1)}deg;--rx:${(-y * 10).toFixed(1)}deg;--gx:${(x * 100).toFixed(0)}%`;
};

export function CertificateWall() {
  const d = useDetail<Frame>();
  const f = d.item;
  return (
    <>
      <ul className="certs">
        {frames.map((x) => (
          <li key={x.key} className="cert" onPointerMove={lean} onPointerLeave={(e) => { e.currentTarget.style.cssText = ''; }}>
            <button type="button" className={`frame-wood cert-open${x.brass ? ' is-brass' : ''}`} aria-haspopup="dialog" onClick={() => d.open(x)}>
              <span className="cert-face">
                <span className="cert-pic">{x.thumb ? <img src={x.thumb} alt="" loading="lazy" decoding="async" /> : <Seal />}</span>
                <span className="cert-text">
                  <span className="cert-title">{x.title}</span>
                  <span>{x.by}</span>
                  {x.when && <span>{x.when}</span>}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Detail open={!!f} onClose={d.close} title={f?.title ?? ''} wide={!!f?.scan}>
        {f && (
          <>
            {f.scan
              ? <img className="cert-scan" src={f.scan.src} width={f.scan.width} height={f.scan.height} alt={`Certificate: ${f.title}, ${f.by}, issued to Mokshit Sharma`} />
              : f.thumb && <img className="cert-scan" src={f.thumb} width={1280} height={720} alt="" />}
            <p className="ui mt-6 text-slate">{f.by}{f.when && `. ${f.when}`}</p>
            <p className="mt-2 text-[1.0625rem] leading-relaxed">{f.about}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {f.project && <Link to={projectHref(f.project)} className="btn btn-brass">See {projectBySlug(f.project)!.name}</Link>}
              {f.links?.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l.label}<span className="sr-only"> (opens in a new tab)</span></a>)}
              {f.href && <a href={f.href} target="_blank" rel="noopener noreferrer" className="btn btn-brass"><FileText size={17} aria-hidden />Open the issuer’s copy<span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
          </>
        )}
      </Detail>
    </>
  );
}
