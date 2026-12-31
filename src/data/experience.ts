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
      'I build and ship AI features on two live platforms with about 200 users each: one for hotel procurement and one for live music in the UAE.',
    work: [
      'Took over a basic prototype of a hotel procurement platform and rebuilt it, including the machine learning and the food and beverage section.',
      'An ML pipeline turns a hotel’s 50-page brochure into structured items and quantities in about 1 second.',
      'An LLM assistant reads the brochure, flags quantity gaps (18 items listed for 20 rooms), asks why and corrects the order.',
      'A price engine combines past prices with live market prices and gives the hotel a benchmark for every requirement.',
      'A ranking scores suppliers on price, location, quality and response time. A quote advisor compares their offers and drafts the question to ask each one.',
      'A hotel described in plain words, or a room list, becomes a filled-in project. A plan checker then points out missing or unusual values and proposes the fix.',
      'For the live-music platform: a recommendation engine that suggests people and gives its reasons, and a search that reads plain sentences.',
      'Its AI assistant, redesigned from the ground up: chat memory, replies in the user’s language, handover to a person, support tickets, and solved tickets that become approved answers.',
      'A separate system of AI agents searches several platforms for potential clients and hands the leads to the sales team.',
      'Cloud work on AWS (EC2 and S3) and Firebase with OTP sign-in, plus a better interface, more accurate calculations and multithreading.',
    ],
    workAreas: ['Platform rebuild', 'Document ML', 'LLM assistant', 'Price engine', 'Suppliers and quotes', 'Smart start and checks', 'Recommendations and search', 'AI assistant', 'Multi-agent lead generation', 'Cloud and quality'],
    projects: ['hotel-procurement', 'music-platform'],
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
    projects: ['movigo'],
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
export const mainRole = roles.find((r) => r.id === 'E01')!; // Movigo, the main engineering job
export const internships = roles.filter((r) => r.type !== 'Employment' && r !== currentRole); // earlier internships
