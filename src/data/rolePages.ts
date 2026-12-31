// One page per role at /roles/<slug>, for applications and cold emails (links may carry ?ref=, which the page
// ignores). Project lists, résumés and experience follow the approved role mapping in private/REDESIGN_REVIEW.md.
// Every sentence is drawn from the project and experience records; no claim appears here that those records do
// not support.

export interface RoleProject {
  slug: string; // the project this entry opens
  also?: string[]; // further projects shown as one entry (the two Kaggle Playground notebooks)
  name?: string; // display name when the entry covers more than one project
  note?: string; // the role-specific detail, when it adds to the project's own copy
}

export interface RolePage {
  slug: string;
  title: string;
  fit: string; // two sentences, from evidence
  resume: { file: string; label: string };
  projects: RoleProject[];
  experience: string[]; // experience ids besides Movigo, most relevant first
  skills: string[]; // names from skills.ts
  area: 'route' | 'signal' | 'field'; // the room colour the role belongs to
}

const resume = (name: string, label: string) => ({ file: `/resume/Mokshit_Sharma_Resume_${name}.pdf`, label });

export const rolePages: RolePage[] = [
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    fit: 'I build LLM applications and models, and I test them on data they have not seen. docIQ finds the right passage in real contracts and cites it, and CricXAI learned from 1.36 million real deliveries and gives its reasons.',
    resume: resume('AI_Engineer', 'AI Engineer résumé'),
    projects: [{ slug: 'dociq' }, { slug: 'sensei-ai' }, { slug: 'cricxai' }, { slug: 'ai-business-analytics' }, { slug: 'naman' }],
    experience: ['E03', 'E12'],
    skills: ['Retrieval with citations and refusal evaluation', 'Gradient boosting: LightGBM and XGBoost', 'SHAP explanations', 'Leakage-safe features, grouped cross-validation, calibration', 'Fine-tuning a small language model with QLoRA', 'Python and FastAPI'],
    area: 'field',
  },
  {
    slug: 'agentic-ai-engineer',
    title: 'Agentic AI Engineer',
    fit: 'I build agents that call real tools while code checks their plans and a person approves the risky step or sets the limits. In SettleAI no agent holds a tool that can move money; Naman applies for jobs by itself, but only within a daily cap and after a claim check.',
    resume: resume('Agentic_AI_Engineer', 'Agentic AI Engineer résumé'),
    projects: [{ slug: 'naman' }, { slug: 'settleai' }, { slug: 'toolforge' }, { slug: 'molbhav' }, { slug: 'voicedesk' }],
    experience: ['E03', 'E12'],
    skills: ['LangGraph state machines, interrupts and checkpoints', 'Model Context Protocol servers and clients', 'Tool calling and multi-step planning', 'Human approval inside the agent loop', 'Structured output with Zod and Pydantic', 'Real-time voice: streaming speech-to-text and text-to-speech'],
    area: 'signal',
  },
  {
    slug: 'software-engineer',
    title: 'Software Engineer',
    fit: 'I write software that handles races, money and restarts correctly, and I build the data structures underneath when it matters. Movigo settled driver races with one conditional write; RouteCore’s hand-built k-d tree is 408 times faster than brute force at 100,000 points.',
    resume: resume('Software_Engineer', 'Software Engineer résumé'),
    projects: [{ slug: 'routecore' }, { slug: 'movigo' }, { slug: 'system-design-atlas' }, { slug: 'settleai' }, { slug: 'dociq' }],
    experience: ['E03'],
    skills: ['Java', 'Hand-built hash map, heap and k-d tree', 'Graph search: Dijkstra, A*, 2-opt', 'System design: workflows, failure views and capacity', 'Concurrency-safe writes and state machines', 'Node.js and Express'],
    area: 'route',
  },
];

/** Pages that existed before there were three roles, and where each now leads. vercel.json redirects them with a 308. */
export const oldRoles: Record<string, string> = {
  'data-analyst': 'ai-engineer',
  'data-scientist': 'ai-engineer',
  'data-engineer': 'ai-engineer',
  'ai-ml-engineer': 'ai-engineer',
  'machine-learning-engineer': 'ai-engineer',
  'generative-ai-engineer': 'ai-engineer',
  'python-developer': 'ai-engineer',
  'full-stack-developer': 'software-engineer',
};

export const rolePageBySlug = (slug: string) => rolePages.find((r) => r.slug === slug);

// Which role each group of work leads to.
export const rolesForDomain: Record<string, string[]> = { agents: ['agentic-ai-engineer'], llm: ['ai-engineer'], software: ['software-engineer'] };
