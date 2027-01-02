import type { Category, Project } from './types';
import { projects } from './projects';
import { profile } from './profile';

// Content for the home page sections that are not projects, experience or credentials. Every line restates a
// project or experience record, or Mokshit's own words (`personal`, `aboutRoles` descriptions).

/* ---------------------------------------------------------------- About: roles lit on the illustration */

// `region` is where on the figure the role lights up: a circle, as fractions of the figure's width and height.
export interface AboutRole {
  id: string;
  title: string;
  body: string;
  projects: string[];
  region: { x: number; y: number; r: number };
  tint: string; // the line drawn to it, in the colour of the area
}

export const aboutRoles: AboutRole[] = [
  {
    id: 'agents', title: 'Agentic AI Engineer',
    body: 'Designs tool-using agents, MCP servers and voice agents, where the model proposes, plain code checks the plan, and a person approves the risky step or sets the limits.',
    projects: ['hotel-procurement', 'settleai', 'molbhav', 'toolforge', 'voicedesk', 'naman'], region: { x: 0.86, y: 0.47, r: 0.075 }, tint: '#6a3daf',
  },
  {
    id: 'ai', title: 'AI Engineer',
    body: 'Builds LLM applications and machine-learning models that are measured before they are trusted: retrieval that cites its passage, validation that keeps a match or company out of its own test, and reasons a non-specialist can read.',
    projects: ['live-music-platform', 'dociq', 'sensei-ai', 'cricxai', 'customer-churn-xai', 'ai-business-analytics', 'ai-brand-assistant', 'ganitguru-exam'], region: { x: 0.53, y: 0.08, r: 0.09 }, tint: '#0d6e63',
  },
  {
    id: 'systems', title: 'Software Engineer',
    body: 'Writes backends that handle races, money and restarts, and the data structures underneath: Java, algorithms, system design and APIs, including Movigo’s backend, built from zero as its founding engineer.',
    projects: ['logistics-marketplace', 'hotel-procurement', 'routecore', 'system-design-atlas', 'settleai'], region: { x: 0.5, y: 0.83, r: 0.17 }, tint: '#36495e',
  },
];

/* ---------------------------------------------------------------- Projects: the bookshelf */

export interface Shelf {
  id: string;
  title: string;
  line: string;
  tint: string;
  slugs: string[]; // in display order
}

const inCats = (cats: Category[]) => projects.filter((p) => cats.includes(p.category)).map((p) => p.slug);
const caseFirst = (slugs: string[]) => {
  const by = (s: string) => projects.find((p) => p.slug === s) as Project;
  return [...slugs].sort((a, b) => Number(!!by(b).caseStudy) - Number(!!by(a).caseStudy));
};

// Three ways to read the same body of work, matching the three project groups.
export const shelves: Shelf[] = [
  { id: 'agentic', title: 'Agents and Voice', tint: '#6a3daf', line: 'Agents that use real tools, with code deciding anything risky and a person approving it; voice agents included.', slugs: caseFirst(inCats(['agents'])) },
  { id: 'aiml', title: 'LLM and ML', tint: '#0d6e63', line: 'LLM systems with measured retrieval, and models with honest evaluation and explanations.', slugs: caseFirst(inCats(['llm'])) },
  { id: 'software', title: 'Software Engineering', tint: '#36495e', line: 'Java, algorithms, system design and production backends: ledgers, state machines and payments.', slugs: caseFirst(inCats(['systems'])) },
];

/* ---------------------------------------------------------------- Skills in six columns, for the assistant */

// Each entry is a skill backed by the named projects or role (skills.ts holds the full evidence).
export const skillColumns: { title: string; items: string[] }[] = [
  { title: 'AI agents and LLMs', items: ['LangGraph state machines and interrupts', 'Model Context Protocol servers and clients', 'Tool calling with human approval', 'RAG: BM25, vector and hybrid retrieval with citations', 'Retrieval and refusal evaluation', 'Fine-tuning a small model with QLoRA', 'Real-time voice: Whisper, streamed and interruptible speech'] },
  { title: 'Machine learning', items: ['Gradient boosting: LightGBM, XGBoost', 'scikit-learn pipelines, pandas and NumPy', 'Leakage-safe features, grouped cross-validation, calibration', 'SHAP explanations', 'PyTorch sequence models, reinforcement learning'] },
  { title: 'Software engineering', items: ['Java', 'Data structures and algorithms: hash map, heap, k-d tree, Dijkstra, A*', 'System design', 'Databases and operating systems: transactions, indexing, locks and processes', 'Concurrency-safe writes and state machines', 'Payments, webhooks and ledgers'] },
  { title: 'Languages and backend', items: ['Python, TypeScript, JavaScript, SQL', 'Node.js, Express, FastAPI, Flask and Django', 'PostgreSQL, MongoDB, SQLite, Chroma, Redis', 'Pusher, WebSockets, background jobs', 'React and Next.js'] },
  { title: 'Cloud, delivery and testing', items: ['Docker and GitHub Actions', 'AWS in production: EC2, S3 and RDS', 'Vercel and serverless functions', 'pytest, Vitest, JUnit, Playwright', 'MLflow experiment tracking'] },
];

/* ---------------------------------------------------------------- Want to know more about me? */

// In Mokshit's own words (31 Oct 2026). Nothing personal is added beyond what he wrote.
export const personal = {
  interests: 'I have followed and traded in the stock market since 2018.',
  learning: 'I learn primarily by building. I prefer understanding a concept, implementing it in a real project, testing it against actual scenarios, and improving it based on what fails. I also learn through technical documentation, courses, open-source projects, competitions and studying how real products and systems are designed.',
  building: 'I enjoy building intelligent systems that solve practical problems: AI agents, machine-learning applications, RAG systems, automation workflows and data-driven products. I particularly enjoy taking an idea beyond a prototype: designing its architecture, implementing it, evaluating its performance and making it reliable enough to use.',
  approach: 'I start by understanding the problem rather than choosing a technology first. I break the product into components, define what success should look like, and build the simplest system that can solve the problem reliably. I use AI models where reasoning or generation is useful, but I don’t give them unrestricted authority over critical operations. The model proposes; deterministic code validates and decides; humans approve irreversible or high-impact actions. I believe a product is not complete just because its demo works. It needs measurable evaluation, sensible failure handling, security, observability and a good user experience.',
};

/* ---------------------------------------------------------------- Testimonials */

// Only real, approved quotes, in the person's own words; `href` is where the original can be read, such as LinkedIn.
// Empty until supplied: the published site leaves the section out while it is empty.
export interface Testimonial { name: string; role: string; org: string; quote: string; href?: string; approved: true }
export const testimonials: Testimonial[] = [];

/* ---------------------------------------------------------------- Contact and links */

export const enquiryTypes = ['Job or internship', 'Freelance project', 'Collaboration', 'Other'];

// Verified profiles only (31 Oct 2026). LeetCode, Kaggle, HackerRank, X and Medium stay off until confirmed.
export const socials: { label: string; href: string }[] = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'Portfolio', href: 'https://mokshitsharma27.vercel.app/' },
];
