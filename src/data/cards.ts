// Short copy for project cards: a one- or two-sentence pitch and one verified technical detail.
// Written for scanning; the full record lives in projects.ts and the case studies.
import { firstSentence, projectBySlug } from './projects';

export const cardCopy: Record<string, { pitch: string; detail: string }> = {
  'logistics-marketplace': {
    pitch: 'A delivery marketplace in Indore with driver and retailer apps published on Google Play and the App Store. I built it as its founding engineer.',
    detail: 'One conditional database write decides which driver wins a booking.',
  },
  'hotel-procurement': {
    pitch: 'A live hotel procurement platform that moves buying out of registers and email. With the AI I built, quotes arrive in about 7 days instead of 5 to 7 weeks.',
    detail: 'Code works out every quantity and price; the model only reads, words and explains.',
  },
  'live-music-platform': {
    pitch: 'A live music platform for local artists in the UAE. I built its AI from scratch. The chatbot, Nour, cut support calls by about 40%.',
    detail: 'Every suggested person comes with the reasons behind the match.',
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
    pitch: 'A team of AI agents that finds jobs, checks every claim and applies within limits I set.',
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
  routecore: {
    pitch: 'A routing and scheduling engine in plain Java, with every data structure written by hand.',
    detail: 'Its k-d tree answers nearest-neighbour queries over 100,000 points 408 times faster than brute force.',
  },
  cricxai: {
    pitch: 'Recommends what to bowl next in a one-day international, with the reasons behind each number.',
    detail: 'Trained on 1.36 million real deliveries, with SHAP reasons for each prediction.',
  },
  'sensei-ai': {
    pitch: 'Calibrated probabilities that a stock touches each price target, published every evening and scored automatically.',
    detail: 'Only calls published before the market opens count towards its live score.',
  },
  'ai-brand-assistant': {
    pitch: 'An AI brand strategist that remembers each brand separately and refines its name, tagline and audience.',
    detail: 'Older turns fold into a rolling summary, so context stays small however long the chat runs.',
  },
  'ai-business-analytics': {
    pitch: 'Upload a CSV and get cleaned data, trained models, SHAP explanations and a written PDF report.',
    detail: 'If the language model is unavailable, the report still ships with a structured summary.',
  },
};

export function cardFor(slug: string) {
  const p = projectBySlug(slug)!;
  return cardCopy[slug] ?? { pitch: firstSentence(p.summary), detail: '' };
}
