import type { ReactNode } from 'react';
import { ArrowUpRight, FileText, Github, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { maturityLabel, projectBySlug } from '../data/projects';
import type { ExternalLink, Maturity } from '../data/types';

// Small shared pieces.

// Quiet text tag. Colour only where it carries meaning: sage for live systems, brass for active work.
const tagTone: Record<Maturity, string> = {
  production: 'text-clear border-clear/50',
  deployed: 'text-clear border-clear/50',
  working: 'border-current/30',
  'in-progress': 'border-brass text-brass',
  prototype: 'border-current/30',
  notebook: 'border-current/20 opacity-80',
  coursework: 'border-current/20 opacity-80',
};

export function StatusMark({ maturity, className = '', tone = 'light' }: { maturity: Maturity; className?: string; tone?: 'light' | 'dark' }) {
  const live = maturity === 'production' || maturity === 'deployed';
  const toneClass = live && tone === 'dark' ? 'text-field-light border-field-light/50' : tagTone[maturity];
  return (
    <span className={`label inline-flex items-center whitespace-nowrap border px-2 py-0.5 ${toneClass} ${className}`}>
      <span className="sr-only">Status: </span>
      {maturityLabel[maturity]}
    </span>
  );
}

const icon = { repo: Github, demo: ArrowUpRight, store: Smartphone, document: FileText, site: ArrowUpRight };

export function Links({ links, className = '' }: { links: ExternalLink[]; className?: string }) {
  if (links.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {links.map((l) => {
        const Icon = icon[l.kind];
        return (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className="ui inline-flex items-center gap-2 font-medium">
              <Icon size={16} aria-hidden className="shrink-0" />
              <span className="link">{l.label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}


// The opening of every inner page: its name on the black stage, under one spotlight.
export function PageHeader({ title, children, crumb, aside }: { title: string; children?: ReactNode; crumb?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="spot-lights" aria-hidden><i className="beam beam-r" /></div>
      <div className="shell relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          {crumb && <div className="label mb-5 text-slate">{crumb}</div>}
          <h1 className="stage-title">{title}</h1>
          {children && <div className="lede mt-6 max-w-2xl font-sans text-slate">{children}</div>}
        </div>
        {aside}
      </div>
    </header>
  );
}

/** A project's picture in the metal frame of the stage. */
export function Framed({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`spot-frame framed ${className}`}>{children}</div>;
}

// Where a project name leads: its case study if it has one, otherwise the archive filtered to it.
export const projectHref = (slug: string) => {
  const p = projectBySlug(slug)!;
  return p.caseStudy ? `/projects/${slug}` : `/projects?q=${encodeURIComponent(p.name)}`;
};
export function ProjectLink({ slug }: { slug: string }) {
  return <Link to={projectHref(slug)} className="link text-charcoal">{projectBySlug(slug)!.name}</Link>;
}
