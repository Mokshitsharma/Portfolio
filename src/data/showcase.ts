import { projectBySlug } from './projects';
import type { ExternalLink } from './types';

// The projects shown under the spotlights on the home page: a tag line and one plain sentence each. Names, links and
// everything else come from projects.ts.

const LINES: Record<string, { tag: string; line: string; name?: string }> = {
  naman: { tag: 'Applies for jobs while I sleep.', line: 'A team of AI agents that finds jobs, scores them, applies on 12 job boards and answers the emails.' },
  settleai: { tag: 'Proof first. Payout second.', line: 'Escrow for work that AI agents hire people to do. AI judges the photo, but only code can release the money.' },
  molbhav: { tag: 'Practise the bargain before you pay.', line: 'A voice coach that bluffs like a real shopkeeper, in 10 Indian languages, then shows you every bluff.' },
  'sensei-ai': { tag: 'Every stock call gets marked.', line: 'Price targets with honest probabilities for 58 NSE stocks, scored in public every trading day.' },
  movigo: { tag: 'A city’s deliveries, built from zero.', line: 'A live marketplace in Indore: the backend, two mobile apps and the AI that runs on top.', name: 'Movigo' },
  toolforge: { tag: 'API spec in. Agent tools out.', line: 'Agents read an API, build a tool server for it, test it live and check it for security holes.' },
  leadscout: { tag: 'Ask in plain words. Get customers.', line: '“Find 20 cafes near Vijay Nagar” becomes a scored list of leads with a first pitch for each.' },
  voicedesk: { tag: 'Haggle all you like. It knows its floor.', line: 'Call a shop from your browser and bargain out loud. The price is set by code, never by the AI’s mood.' },
  dociq: { tag: 'Every answer shows its page.', line: 'Ask questions of contracts and invoices, and see the exact passage each answer came from.' },
  'ganitguru-exam': { tag: 'Finds the step that went wrong.', line: 'An AI maths teacher that reads a student’s working and explains the first mistake in English or Hindi.', name: 'GanitGuru' },
  'ai-brand-assistant': { tag: 'A strategist that never forgets your brand.', line: 'Builds a name, tag line and audience with you, and keeps a separate memory for every brand.' },
  'disaster-response-agent': { tag: 'Calm answers when it matters.', line: 'A safety assistant that searches the web live and gives clear evacuation guidance.' },
  cricxai: { tag: 'What to bowl next, and why.', line: 'Learned from 1.36 million real ODI balls. It suggests the delivery and explains the reason.' },
  'customer-churn-xai': { tag: 'Who will leave, and how to keep them.', line: 'Predicts which customers are about to go and explains each one in plain English.', name: 'Churn XAI' },
  'ai-business-analytics': { tag: 'Spreadsheet in. Full report out.', line: 'Upload a CSV and get it cleaned, analysed, modelled and explained as a finished report.' },
  'job-market-tracker': { tag: 'What AI jobs really ask for.', line: 'A daily pipeline that reads thousands of job posts and measures the skills they want.', name: 'Job Market Tracker' },
  routecore: { tag: 'The shortest way, from scratch.', line: 'A route engine on hand-built data structures: nearest stop 408 times faster than brute force.' },
  'system-design-atlas': { tag: 'How the big apps could work.', line: 'Interactive tutorials on designing Uber, Netflix and IRCTC, with diagrams you can break.' },
  refera: { tag: 'Refer. Earn. Withdraw.', line: 'A fintech referral platform with multi-level commissions and a ledger that can only be added to.' },
  'hyperlocal-marketplace': { tag: 'From the corner shop to your door.', line: 'Order from local shops, with an order flow that survives crashes, races and late payments.' },
  'dairy-collection-manager': { tag: 'Every litre. Every rupee.', line: 'The daily register of a milk centre: fat-based rates, supplier accounts and settlements.' },
};

export interface Act { slug: string; name: string; tag: string; line: string; links: ExternalLink[]; page?: string }

const WORD: Record<ExternalLink['kind'], string> = { demo: 'Live demo', site: 'Live site', repo: 'Code', store: 'App', document: 'Document' };
const ORDER: ExternalLink['kind'][] = ['demo', 'site', 'store', 'repo', 'document'];
// Something to try comes first, then the code; a video goes last.
const place = (l: ExternalLink) => (/video/i.test(l.label) ? 9 : ORDER.indexOf(l.kind));

function act(slug: string): Act {
  const p = projectBySlug(slug);
  if (!p) throw new Error(`showcase: no project "${slug}"`);
  const links = [...p.links]
    .sort((a, b) => place(a) - place(b))
    .map((l) => ({ ...l, label: l.label.startsWith('Demo and') ? 'Demo and design' : l.kind === 'store' ? l.label.replace(/^Movigo /, '').replace(/ on (the )?/, ', ') : /video/i.test(l.label) ? 'Video' : WORD[l.kind] }));
  const { tag, line, name } = LINES[slug];
  return { slug, name: name ?? p.name, tag, line, links, page: p.caseStudy ? `/projects/${slug}` : undefined };
}

export const topActs = ['naman', 'settleai', 'molbhav', 'sensei-ai', 'movigo'].map(act);

export const showcase = [
  { id: 'agents', title: 'AI agents', note: 'Software that gets the job done by itself', acts: ['naman', 'settleai', 'toolforge', 'leadscout'] },
  { id: 'voice', title: 'Voice AI', note: 'You talk, it talks back', acts: ['molbhav', 'voicedesk'] },
  { id: 'llm', title: 'Language models', note: 'Reading, checking and explaining', acts: ['dociq', 'ganitguru-exam', 'ai-brand-assistant', 'disaster-response-agent'] },
  { id: 'ml', title: 'Machine learning and data', note: 'Predictions with their reasons', acts: ['sensei-ai', 'cricxai', 'customer-churn-xai', 'ai-business-analytics', 'job-market-tracker'] },
  { id: 'systems', title: 'Full-stack systems', note: 'Real products, end to end', acts: ['movigo', 'routecore', 'system-design-atlas', 'refera', 'hyperlocal-marketplace', 'dairy-collection-manager'] },
].map((c) => ({ ...c, acts: c.acts.map(act) }));
