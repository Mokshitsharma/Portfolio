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
    fit: 'I ship AI features to production and test models on data they have not seen. YaSalam, a live music platform with about 200 users, runs my recommendation engine, and docIQ finds the right passage in real contracts and cites it.',
    resume: resume('AI_Engineer', 'AI Engineer résumé'),
    projects: [{ slug: 'live-music-platform' }, { slug: 'hotel-procurement' }, { slug: 'logistics-marketplace' }, { slug: 'dociq' }, { slug: 'toolforge' }],
    experience: ['E18', 'E03'],
    skills: ['Recommendation and ranking systems', 'Retrieval with citations and refusal evaluation', 'Gradient boosting: LightGBM and XGBoost', 'SHAP explanations', 'Leakage-safe features, grouped cross-validation, calibration', 'Fine-tuning a small language model with QLoRA', 'Python and FastAPI'],
    area: 'field',
  },
  {
    slug: 'agentic-ai-engineer',
    title: 'Agentic AI Engineer',
    fit: 'I build agents that call real tools while code checks their plans and a person approves the risky step or sets the limits. My voice agent resolved 81% of 1,200+ calls at Movigo, and in SettleAI no agent holds a tool that can move money.',
    resume: resume('Agentic_AI_Engineer', 'Agentic AI Engineer résumé'),
    projects: [{ slug: 'hotel-procurement' }, { slug: 'logistics-marketplace' }, { slug: 'settleai' }, { slug: 'molbhav' }, { slug: 'toolforge' }],
    experience: ['E18', 'E03'],
    skills: ['LangGraph state machines, interrupts and checkpoints', 'Model Context Protocol servers and clients', 'Tool calling and multi-step planning', 'Human approval inside the agent loop', 'Structured output with Zod and Pydantic', 'Real-time voice: streaming speech-to-text and text-to-speech'],
    area: 'signal',
  },
  {
    slug: 'software-engineer',
    title: 'Software Engineer',
    fit: 'I build production systems from zero and put AI inside them: backends that handle races, money and restarts, deployed on AWS. Movigo settled driver races with one conditional write; RouteCore’s hand-built k-d tree is 408 times faster than brute force at 100,000 points.',
    resume: resume('Software_Engineer', 'Software Engineer résumé'),
    projects: [{ slug: 'logistics-marketplace' }, { slug: 'hotel-procurement' }, { slug: 'live-music-platform' }, { slug: 'settleai' }, { slug: 'routecore' }],
    experience: ['E18', 'E03'],
    skills: ['Java', 'Hand-built hash map, heap and k-d tree', 'Graph search: Dijkstra, A*, 2-opt', 'System design: workflows, failure views and capacity', 'Databases: transactions, indexing and row locks', 'Concurrency-safe writes and state machines', 'AWS in production: EC2, S3 and RDS', 'Node.js and Express'],
    area: 'route',
  },
  {
    slug: 'forward-deployed-engineer',
    title: 'Forward Deployed Engineer',
    fit: 'I sit with the problem, build the AI that fits it and ship it to the people who use it. I have done that for a delivery marketplace (Movigo), hotel buyers (OSVYN), local artists (YaSalam) and 12+ clients at Kangaroo Software, where sales rose 18% on average.',
    resume: resume('Agentic_AI_Engineer', 'Agentic AI Engineer résumé'),
    projects: [{ slug: 'hotel-procurement' }, { slug: 'logistics-marketplace' }, { slug: 'live-music-platform' }, { slug: 'settleai' }, { slug: 'dociq' }],
    experience: ['E18', 'E03'],
    skills: ['Assistants that answer from live product data', 'Tool calling and multi-step planning', 'Python and FastAPI', 'TypeScript, React and Next.js', 'AWS in production: EC2, S3 and RDS', 'PostgreSQL and SQL'],
    area: 'signal',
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
