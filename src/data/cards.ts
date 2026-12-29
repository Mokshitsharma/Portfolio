// Short copy for project cards: a one- or two-sentence pitch and one verified technical detail.
// Written for scanning; the full record lives in projects.ts and the case studies.
import { firstSentence, projectBySlug } from './projects';

export const cardCopy: Record<string, { pitch: string; detail: string }> = {
  movigo: {
    pitch: 'A delivery marketplace in Indore that ran until November 2026, with driver and retailer apps published on Google Play and the App Store. I built it as its founding engineer.',
    detail: 'One conditional database write decides which driver wins a booking.',
  },
  settleai: {
    pitch: 'Escrow for real-world jobs that AI agents hire people to do. Deterministic code approves every payout.',
    detail: 'Every payout and refund claims its record before PayPal is called, so simultaneous requests pay once.',
  },
  toolforge: {
    pitch: 'Turns an OpenAPI spec into an MCP server, then tests it against the live API and audits it.',
    detail: 'Parses all 18 real OpenAPI specs in its benchmark, 1,887 endpoints in total.',
  },
  naman: {
    pitch: 'A voice agent for my laptop and phone that waits for a yes before changing anything.',
    detail: 'A code check, not a model, holds any automatic job email with an unsupported claim.',
  },
  voicedesk: {
    pitch: 'Call a shop from your browser and haggle over the price. Fixed rules decide every rupee; the model only says it.',
    detail: 'No price below the floor in 1,000,000 simulated negotiations.',
  },
  dociq: {
    pitch: 'Ask questions of contracts and invoices and get answers that cite the passage they came from.',
    detail: 'Each cited sentence is checked against its passage, and an uncited answer is labelled as one.',
  },
  refera: {
    pitch: 'Referral commissions for loans and cards, paid into a ledger that cannot be edited.',
    detail: 'A database trigger rejects every update or delete on ledger entries.',
  },
  routecore: {
    pitch: 'A routing and scheduling engine in plain Java, with every data structure written by hand.',
    detail: 'Its k-d tree answers nearest-neighbour queries over 100,000 points 408 times faster than brute force.',
  },
  cricxai: {
    pitch: 'Recommends what to bowl next in a one-day international, with the reasons behind each number.',
    detail: 'Trained on 1.36 million real deliveries, with SHAP reasons for each prediction.',
  },
  'fieldops-ai': {
    pitch: 'Attendance, onboarding and performance tracking for a field team of about twenty.',
    detail: 'GPS points go up in one batch a minute instead of one request per point.',
  },
  'hyperlocal-marketplace': {
    pitch: 'Orders from local shops, delivered by riders, on a state machine built to survive races and restarts.',
    detail: 'Every status change is a compare-and-set update; in-flight orders are reconciled on boot.',
  },
  'sensei-ai': {
    pitch: 'Calibrated probabilities that a stock touches each price target, published every evening and scored automatically.',
    detail: 'Only calls published before the market opens count towards its live score.',
  },
  'voicedesk-bargain': {
    pitch: 'The first Python prototype of the price-negotiating voice agent, speaking English, Hindi and Hinglish.',
    detail: 'A price guard checks every spoken sentence, Hindi number words included, before it reaches speech.',
  },
  'ai-brand-assistant': {
    pitch: 'An AI brand strategist that remembers each brand separately and refines its name, tagline and audience.',
    detail: 'Older turns fold into a rolling summary, so context stays small however long the chat runs.',
  },
  'ai-business-analytics': {
    pitch: 'Upload a CSV and get cleaned data, trained models, SHAP explanations and a written PDF report.',
    detail: 'If the language model is unavailable, the report still ships with a structured summary.',
  },
  'dairy-collection-manager': {
    pitch: 'A milk-collection register that prices milk by fat content and settles supplier accounts.',
    detail: 'Settlement runs in one database transaction, repaying the oldest advance first.',
  },
};

export function cardFor(slug: string) {
  const p = projectBySlug(slug)!;
  return cardCopy[slug] ?? { pitch: firstSentence(p.summary), detail: '' };
}
