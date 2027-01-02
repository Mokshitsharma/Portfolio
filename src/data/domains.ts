import { skillGroups } from './skills';

// The three groups of work. Each lists projects, one measured result from those projects' records, and skills named
// exactly as in skills.ts, so every skill shown is one the Skills page backs with projects.

export interface Domain {
  id: string;
  title: string;
  line: string; // what the work in this domain is, in one sentence
  evidence: string; // one verified result
  projects: string[]; // slugs
  skills: string[]; // names from skills.ts
}

export const domains: Domain[] = [
  {
    id: 'agents',
    title: 'Agents and Voice',
    line: 'Agents that call real tools, with code checking every plan and a person approving the risky step.',
    evidence: 'On 100 real photos with simulated cheating, SettleAI caught 294 of 300 reused copies and held 0 of 50 genuine ones.',
    projects: ['hotel-procurement', 'settleai', 'molbhav', 'toolforge', 'voicedesk', 'naman'],
    skills: ['LangGraph state machines, interrupts and checkpoints', 'Model Context Protocol servers and clients', 'Tool calling and multi-step planning', 'Human approval inside the agent loop', 'Structured output with Zod and Pydantic', 'Real-time voice: streaming speech-to-text and text-to-speech'],
  },
  {
    id: 'llm',
    title: 'LLM and ML',
    line: 'Answers that cite their source, and models evaluated on held-out data with reasons a non-specialist can read.',
    evidence: 'On 20 unseen real contracts, docIQ found the right passage in its top 5 for 97 of 100 of CUAD’s own questions.',
    projects: ['live-music-platform', 'dociq', 'sensei-ai', 'cricxai', 'customer-churn-xai', 'ai-business-analytics', 'ai-brand-assistant', 'ganitguru-exam'],
    skills: ['Retrieval with citations and refusal evaluation', 'Gradient boosting: LightGBM and XGBoost', 'SHAP explanations', 'Leakage-safe features, grouped cross-validation, calibration', 'PyTorch sequence models (LSTM, temporal CNN)'],
  },
  {
    id: 'software',
    title: 'Software Engineering',
    line: 'Java, data structures, system design and backends that handle money, races and restarts in code.',
    evidence: 'On 200 real Amazon delivery routes, RouteCore’s travel time was equal to or shorter than the driver’s order every time, with a median of 10.5% less.',
    projects: ['logistics-marketplace', 'hotel-procurement', 'routecore', 'system-design-atlas', 'settleai'],
    skills: ['Java', 'Hand-built hash map, heap and k-d tree', 'Graph search: Dijkstra, A*, 2-opt', 'System design: workflows, failure views and capacity', 'Concurrency-safe writes and state machines', 'Payments and webhooks: Razorpay, PayPal'],
  },
];

const known = new Set(skillGroups.flatMap((g) => g.skills.map((x) => x.name)));
/** A domain's skills, keeping only names the Skills page lists. */
export const skillsFor = (d: Domain) => d.skills.filter((n) => known.has(n));
