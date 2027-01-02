import { projectBySlug } from './projects';
import type { ExternalLink } from './types';

// The projects shown on the home page, under the spotlights and in the groups below them: a tag line and one plain sentence each. Names, links and
// everything else come from projects.ts.

const LINES: Record<string, { tag: string; line: string; name?: string }> = {
  'hotel-procurement': { tag: 'Hotel buying, without the registers.', line: 'Quotes in about 7 days instead of 5 to 7 weeks. My AI reads the brochure, ranks suppliers and answers from the hotel’s own data.' },
  'live-music-platform': { tag: 'Helps local artists find their people.', line: 'I built its AI from scratch. Nour, the chatbot, cut support calls by about 40%, and artists now get people recommended to them.' },
  naman: { tag: 'Applies for jobs while I sleep.', line: 'A team of AI agents that finds jobs, scores them, applies on 12 job boards and answers the emails.' },
  settleai: { tag: 'Proof first. Payout second.', line: 'Escrow for work that AI agents hire people to do. AI judges the photo, but only code can release the money.' },
  molbhav: { tag: 'Practise the bargain before you pay.', line: 'A voice coach that bluffs like a real shopkeeper, in 10 Indian languages, then shows you every bluff.' },
  'sensei-ai': { tag: 'Every stock call gets marked.', line: 'Price targets with honest probabilities for 58 NSE stocks, scored in public every trading day.' },
  'logistics-marketplace': { tag: 'A city’s deliveries, built from zero.', line: 'A marketplace in Indore: the backend, two mobile apps and the AI on top.', name: 'Movigo' },
  toolforge: { tag: 'API spec in. Agent tools out.', line: 'Agents read an API, build a tool server for it, test it live and check it for security holes.' },
  voicedesk: { tag: 'Haggle all you like. It knows its floor.', line: 'Call a shop from your browser and bargain out loud. The price is set by code, never by the AI’s mood.' },
  dociq: { tag: 'Every answer shows its page.', line: 'Ask questions of contracts and invoices, and see the exact passage each answer came from.' },
  'ganitguru-exam': { tag: 'Finds the step that went wrong.', line: 'An AI maths teacher that reads a student’s working and explains the first mistake in English or Hindi.', name: 'GanitGuru' },
  'ai-brand-assistant': { tag: 'A strategist that never forgets your brand.', line: 'Builds a name, tag line and audience with you, and keeps a separate memory for every brand.' },
  cricxai: { tag: 'What to bowl next, and why.', line: 'Learned from 1.36 million real ODI balls. It suggests the delivery and explains the reason.' },
  'customer-churn-xai': { tag: 'Who will leave, and how to keep them.', line: 'Predicts which customers are about to go and explains each one in plain English.', name: 'Churn XAI' },
  'ai-business-analytics': { tag: 'Spreadsheet in. Full report out.', line: 'Upload a CSV and get it cleaned, analysed, modelled and explained as a finished report.' },
  routecore: { tag: 'The shortest way, from scratch.', line: 'A route engine on hand-built data structures: nearest stop 408 times faster than brute force.' },
  'system-design-atlas': { tag: 'How the big apps could work.', line: 'Interactive tutorials on designing Uber, Netflix and IRCTC, with diagrams you can break.' },
};

export interface Act { slug: string; name: string; tag: string; line: string; links: { label: string; href: string }[]; page?: string }

// Demo videos that live next to the code.
const VIDEO: Record<string, string> = {
  naman: 'https://github.com/Mokshitsharma/Naman/blob/HEAD/media/naman-v0.14.mp4',
  dociq: 'https://github.com/Mokshitsharma/docIQ/blob/HEAD/media/docIQ_demo.mp4',
  voicedesk: 'https://github.com/Mokshitsharma/VoiceDesk/blob/HEAD/docs/media/voicedesk_trial_en.mp4',
};

/** The project's explaining picture, where one was made. */
export const posterFor = (slug: string) => (slug in LINES ? `/images/posters/${slug}.webp` : undefined);

function act(slug: string): Act {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`showcase: no project "${slug}"`);
  // The product itself first, then a demo video, then the code. With nothing to open, the code leads.
  const isVideo = (l: ExternalLink) => /video/i.test(l.label);
  const live = p.links.filter((l) => (l.kind === 'demo' || l.kind === 'site') && !isVideo(l)).map((l) => ({ label: 'Live link', href: l.href }));
  const apps = p.links.filter((l) => l.kind === 'store' && /Google Play/.test(l.label)).map((l) => ({ label: /Driver/.test(l.label) ? 'Driver app' : 'Customer app', href: l.href }));
  const film = VIDEO[slug] ?? p.links.find(isVideo)?.href;
  const code = p.links.filter((l) => l.kind === 'repo').map((l) => ({ label: slug === 'naman' ? 'Showcase on GitHub' : live.length ? 'Code' : 'Code on GitHub', href: l.href }));
  const links = [...live, ...apps, ...(film ? [{ label: 'Demo video', href: film }] : []), ...code];
  // A project with nothing public to open leads to its entry in the project list.
  const page = p.caseStudy ? `/projects/${slug}` : links.length ? undefined : `/projects?q=${encodeURIComponent(p.name)}`;
  const { tag, line, name } = LINES[slug];
  return { slug, name: name ?? p.name, tag, line, links, page };
}

export const topActs = ['logistics-marketplace', 'hotel-procurement', 'live-music-platform', 'settleai', 'molbhav', 'toolforge'].map(act);

export const showcase = [
  { id: 'agents', title: 'Agents and Voice', note: 'Software that gets the job done, within limits a person sets', acts: ['hotel-procurement', 'settleai', 'molbhav', 'toolforge', 'voicedesk', 'naman'] },
  { id: 'llm', title: 'LLM and ML', note: 'Answers with their sources, predictions with their reasons', acts: ['live-music-platform', 'dociq', 'sensei-ai', 'cricxai', 'customer-churn-xai', 'ai-business-analytics', 'ai-brand-assistant', 'ganitguru-exam'] },
  { id: 'systems', title: 'Software Engineering', note: 'Java, algorithms, system design and backends', acts: ['logistics-marketplace', 'routecore', 'system-design-atlas'] },
].map((c) => ({ ...c, acts: c.acts.map(act) }));
