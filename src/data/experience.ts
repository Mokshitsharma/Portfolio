import type { Role } from './types';

// Dates follow the offer letter or certificate for each role. Roles without a supporting document are kept
// out of the published list (see private/, git-ignored).

const drive = (id: string, label = 'Internship document'): { label: string; href: string; kind: 'document' } => ({
  label,
  href: `https://drive.google.com/file/d/${id}/view?usp=sharing`,
  kind: 'document',
});

export const roles: Role[] = [
  {
    id: 'E18',
    org: 'Astrapse Labs LLP',
    place: 'Remote Internship',
    title: 'AI/ML Engineer',
    start: '2026-12',
    end: 'present',
    type: 'Internship',
    summary:
      'I build and ship AI features on two live platforms with about 200 users each: OSVYN for hotel procurement and YaSalam for live music in the UAE.',
    workGroups: [
      { title: 'OSVYN', line: 'Hotel procurement, moved out of registers and email. Hotels now get quotes in about 7 days instead of 5 to 7 weeks. Live, about 200 users.', href: 'https://www.osvyn.asia', count: 7 },
      { title: 'YaSalam', line: 'A live music platform that supports local artists in the UAE. Its AI assistant cut support calls by about 40%. Live, about 200 users.', href: 'https://yasalam.music', count: 5 },
      { title: 'For the company', line: 'Finding new clients.', count: 1 },
    ],
    work: [
      'Built a setup that turns a hotel described in plain words, or a room list, into a filled-in project, and a plan checker that points out missing or unusual values and proposes the fix.',
      'Built a ranking that scores suppliers on price, location, quality and response time, and a quote advisor that compares their offers and drafts the question to ask each one.',
      'Built an LLM assistant that reads the brochure, flags quantity gaps (18 items listed for 20 rooms), asks why and corrects the order.',
      'Rebuilt the brochure parser: about 50 pages now take about 2 seconds instead of 20, and the values fill the hotel’s form, which replaces typing them in by hand.',
      'Built a price engine that combines past prices with live market prices and gives the hotel a benchmark for every requirement.',
      'Took over a basic prototype and rebuilt it, including the food and beverage section, more accurate calculations and multithreading, with AWS (EC2 and S3) and Firebase OTP sign-in.',
      'Tightened access control, so each hotel’s files and chats stay private to that hotel and suppliers cannot change their own score.',
      'Built Nour, the platform’s chatbot, from scratch. It cut support calls by about 40%. It remembers the conversation, replies in the user’s language, guides people around the app and hands over to a person when one is needed.',
      'Nour resolves about 80% of the tickets raised in chat by itself. When a person solves one, it becomes a drafted answer, and once an admin approves it Nour uses it from then on.',
      'Built from scratch: it suggests the right people by what each side needs, city, shared genres, connections in common and activity, and shows the reasons beside every match.',
      'Finds people from a normal sentence instead of filters. Code reads the known words and the model is called only for the rest.',
      'Tracks which suggestions are opened, requested and accepted, and checks the assistant against a fixed set of questions before a release.',
      'A system of AI agents searches several platforms for potential clients and hands the leads to the sales team.',
    ],
    workAreas: ['Smart start and checks', 'Suppliers and quotes', 'LLM assistant', 'Document ML', 'Price engine', 'Platform and cloud', 'Security', 'AI assistant', 'Support that learns', 'Recommendation engine', 'Plain-words search', 'Measured results', 'Multi-agent lead generation'],
    projects: ['hotel-procurement', 'live-music-platform'],
  },
  {
    id: 'E01',
    org: 'Movigo Innovations Pvt. Ltd.',
    place: 'Indore',
    title: 'Founding Engineer (AI/ML)',
    titles: [
      { title: 'App Developer (part-time)', from: '2026-04' },
      { title: 'Lead App Developer (full-time)', from: '2026-05' },
      { title: 'Founding Engineer (AI/ML)', from: '2026-06' },
    ],
    start: '2026-04',
    end: '2026-11',
    type: 'Employment',
    summary:
      'I built the product from zero and launched it, then added the data and AI layer that ran it: forecasting, cancellation-risk scoring, dispatch ranking and pricing, a voice calling agent, a support copilot and document verification. Later I also reviewed the work of one junior engineer.',
    work: [
      'Shipped to production: demand forecasting, cancellation-risk scoring, smart dispatch ranking, supply-aware surge pricing, fraud and churn detection and ETA correction, tracked with MLflow and drift monitoring (reported).',
      'Cancellations fell from 40% to 12% with about 3x order growth in September and October 2026. Price-match accuracy rose from 65% to 92% (reported by Movigo).',
      'A voice calling agent that handled 1,200+ calls and resolved 81% without a person, and a RAG support copilot for driver and retailer policy questions, both with human escalation (reported).',
      'OCR with checksum validation, face match and a human-review queue, keeping identity data masked (reported).',
      'A Node.js and MongoDB backend with real-time dispatch, race-safe booking acceptance and signature-verified Razorpay payments; Flutter driver and retailer apps published on Google Play and the App Store.',
      'Server-driven pricing, zones and dispatch radius that operations change without an app release; releases on Codemagic; a move from a VPS to AWS (reported).',
      'Live tracking and chat moved from Socket.IO to Pusher under real traffic with no downtime. A 60-second cache cut pricing reads on the database from 100+ a second to zero, and a self-hosted map router cut the Google Maps bill.',
      'Reports for the founders on demand by zone, driver performance, pricing and expansion, and the product specs for surge pricing, driver incentives, referrals and loyalty.',
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'Flutter', 'Pusher', 'Razorpay', 'Firebase Cloud Messaging', 'OSRM', 'Codemagic'],
    workAreas: ['Applied ML', 'Results', 'Voice AI and RAG', 'Document verification', 'Platform', 'Operations and cloud', 'Speed and cost', 'Analysis and product'],
    projects: ['logistics-marketplace'],
  },
  {
    id: 'E03', org: 'Kangaroo Software Pvt. Ltd.', place: 'Indore', title: 'Data Science Intern',
    start: '2025-10', end: '2026-01', type: 'Internship',
    summary: 'Machine-learning models and chatbots for 12+ clients of a company that builds software for other businesses, from data preparation to delivery. On average client sales rose 18%, profit rose 15% and expenses fell 10% (as reported). Also a sales forecasting model with 79% accuracy, a chatbot designed around ethical AI and a speech-to-text solution.',
    proof: [drive('1ZPBgGkkDBb1CWGArpvjBl-zUiDwCzPo1')],
    work: [
      'A sales prediction model that reached 79% accuracy on weekly sales.',
      'Machine-learning models and chatbots for 12+ clients, from data preparation to delivery. On average their sales rose 18%, profit rose 15% and expenses fell 10% (as reported).',
      'Helped one client cut its expenses by about ₹5 lakh a year.',
      'An AI chatbot designed around ethical AI.',
      'A speech-to-text solution.',
    ],
    workAreas: [
      'Sales prediction',
      'Client work',
      'Cost savings',
      'Chatbot',
      'Speech',
    ],
  },
  {
    id: 'E12', org: 'Evoastra Ventures', title: 'Artificial Intelligence Intern', start: '2024-10', end: '2024-11', type: 'Internship',
    terms: 'One month',
    summary: 'A sentiment-analysis pipeline on 50,000+ Reddit posts: cleaned and prepared the text, then compared logistic regression and naive Bayes on TF-IDF features.',
    tech: ['Python', 'TF-IDF', 'Logistic regression', 'Naive Bayes'],
    work: [
      'Cleaned and prepared 50,000+ Reddit posts.',
      'Turned the text into TF-IDF features.',
      'Compared logistic regression with naive Bayes for sentiment analysis.',
    ],
  },
];

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatMonth(ym: string) {
  if (ym === 'present') return 'Present';
  const [y, m] = ym.split('-');
  return `${months[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string, end: string) {
  if (start === end) return formatMonth(start);
  const [sy] = start.split('-');
  const [ey] = end.split('-');
  if (end !== 'present' && sy === ey) return `${formatMonth(start).split(' ')[0]} - ${formatMonth(end)}`;
  return `${formatMonth(start)} - ${formatMonth(end)}`;
}

export const currentRole = roles.find((r) => r.id === 'E18')!;
/** The current role's line labels with their product in front, for places that show the lines without the product headings. */
export const currentAreas = currentRole.workGroups!.flatMap((g, i, all) => {
  const from = all.slice(0, i).reduce((sum, x) => sum + x.count, 0);
  return currentRole.workAreas!.slice(from, from + g.count).map((a) => (g.href ? `${g.title}: ${a}` : a));
});
export const mainRole = roles.find((r) => r.id === 'E01')!; // Movigo, the main engineering job
export const internships = roles.filter((r) => r.type !== 'Employment' && r !== currentRole); // earlier internships
