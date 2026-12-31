import { caseStudies } from './data/caseStudies';
import { rolePages } from './data/rolePages';
import { profile, site } from './data/profile';

// Per-route metadata. The prerender script writes it into each HTML file; the client updates it on navigation.

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article' | 'profile';
}

const suffix = `${profile.name}`;

const fixed: PageMeta[] = [
  {
    path: '/',
    title: `${profile.name} | AI Engineer | Agentic AI`,
    description: 'I build AI agents that do real work, safely. AI engineer in agentic AI, voice agents, RAG and machine learning, with software engineering in Java, system design and backends.',
    type: 'profile',
  },
  {
    path: '/projects',
    title: `Projects | ${suffix}`,
    description: 'Agents and voice, LLM and ML, and software engineering: every project with its status, stack, tests and code links.',
  },
  {
    path: '/experience',
    title: `Experience | ${suffix}`,
    description: `AI/ML Engineer at Astrapse Labs since December 2026 (OSVYN and YaSalam), Founding Engineer (AI/ML) at Movigo Innovations from April to November 2026, and internships in data science and AI.`,
  },
  {
    path: '/skills',
    title: `Skills | ${suffix}`,
    description: 'AI agents, machine learning, Java, algorithms, system design and backends, each skill linked to the projects that use it.',
  },
  {
    path: '/about',
    title: `About | ${suffix}`,
    description: 'How I build AI agents that do real work safely, with education and credentials.',
  },
  {
    path: '/achievements',
    title: `Achievements | ${suffix}`,
    description: 'Certificates, the degree in progress, Movigo apps published on Google Play and the App Store, and entries to the PayPal AI Hackathon 2026 and the Sarvam Year-End Hackathon.',
  },
  {
    path: '/roles',
    title: `Roles | ${suffix}`,
    description: 'One page per role: AI Engineer, Agentic AI Engineer, Software Engineer and Forward Deployed Engineer, each with five projects.',
  },
  {
    path: '/contact',
    title: `Contact | ${suffix}`,
    description: 'Email or send a message about a role or a project.',
  },
];

export const caseStudyMeta: PageMeta[] = caseStudies.map((c) => ({
  path: `/projects/${c.slug}`,
  title: `${c.title} | ${suffix}`,
  description: c.lede.length > 200 ? `${c.lede.slice(0, c.lede.lastIndexOf(' ', 197))}...` : c.lede,
  type: 'article',
}));

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: `Page not found | ${suffix}`,
  description: 'This page does not exist.',
};

export const roleMeta: PageMeta[] = rolePages.map((r) => ({
  path: `/roles/${r.slug}`,
  title: `${r.title} | ${suffix}`,
  description: r.fit.length > 200 ? `${r.fit.slice(0, r.fit.lastIndexOf(' ', 197))}...` : r.fit,
}));

export const publicPages: PageMeta[] = [...fixed, ...caseStudyMeta, ...roleMeta];

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return publicPages.find((p) => p.path === clean) ?? notFoundMeta;
}

export const canonical = (path: string) => `${site.url}${path === '/' ? '/' : path}`;

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${site.url}/#person`,
        name: profile.name,
        jobTitle: 'AI Engineer',
        description: profile.line,
        knowsAbout: ['AI agents', 'Agentic AI', 'Voice agents', 'Retrieval-augmented generation', 'Machine learning', 'Software engineering', 'Java', 'System design'],
        address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressCountry: 'IN' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Devi Ahilya Vishwavidyalaya' },
        url: site.url,
        sameAs: [profile.github, profile.linkedin],
      },
      { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#person` } },
    ],
  };
}

// Plain string head tags, used by the prerender script. Kept here so both sides agree on the markup.
export function headTags(meta: PageMeta): string {
  const url = canonical(meta.path);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.path === '/404' ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.type ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/link-preview.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(`${profile.name}, ${profile.headline}`)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${site.url}/link-preview.jpg" />`,
  ];
  if (meta.path === '/') tags.push(`<script type="application/ld+json">${JSON.stringify(personJsonLd())}</script>`);
  return tags.join('\n    ');
}
