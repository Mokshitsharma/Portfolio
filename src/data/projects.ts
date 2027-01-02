import type { Category, ExternalLink, Maturity, Project } from './types';

// Every published project. Ids match the career-research registry (E:\Career\career-research).
// Records that cannot be published accurately are kept out of the client bundle; see private/ (git-ignored).

const gh = (repo: string): ExternalLink => ({ label: 'Source on GitHub', href: `https://github.com/Mokshitsharma/${repo}`, kind: 'repo' });

export const categories: { id: Category; title: string; short: string; blurb: string }[] = [
  { id: 'agents', title: 'Agents and Voice', short: 'Agents and Voice', blurb: 'Agents and voice agents that call real tools, with code checking every plan and a person approving the risky step.' },
  { id: 'llm', title: 'LLM and ML', short: 'LLM and ML', blurb: 'Answers that cite their source and models that explain their predictions, measured on held-out data.' },
  { id: 'systems', title: 'Software Engineering', short: 'Software Engineering', blurb: 'Java, data structures, system design and backends, with races, retries and restarts handled in code.' },
];

// Status vocabulary. "Working" means it runs end to end.
export const maturityLabel: Record<Maturity, string> = {
  shipped: 'Shipped',
  deployed: 'Deployed',
  working: 'Working',
  'in-progress': 'In development',
  prototype: 'Prototype',
  notebook: 'Notebook or script',
  coursework: 'Coursework',
};

const allProjects: Project[] = [
  // Shipped to production
  {
    id: 'P06', slug: 'logistics-marketplace', featured: true, name: 'Movigo logistics platform', category: 'systems', also: ['agents', 'llm'], maturity: 'shipped', period: 'Apr - Nov 2026',
    summary: 'A delivery marketplace in Indore, built end to end as its founding engineer, with a data and AI layer on top: demand forecasting, cancellation-risk scoring, dispatch ranking and pricing, a voice calling agent, a support copilot and document verification.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Flutter', 'Pusher', 'Razorpay', 'Firebase Cloud Messaging', 'OSRM'],
    links: [
      { label: 'Movigo Driver on Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.movigodriver', kind: 'store' },
      { label: 'Movigo Retailer on Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.movigocustomer', kind: 'store' },
      { label: 'Movigo Retailer on the App Store', href: 'https://apps.apple.com/in/app/movigo-retailer-app/id6793887251', kind: 'store' },
    ],
    linkNote: 'Company code.',
    tests: '8 Flutter test files across the driver and retailer apps.',
    caseStudy: true,
  },
  {
    id: 'P80', slug: 'hotel-procurement', featured: true, name: 'OSVYN', category: 'agents', also: ['llm', 'systems'], maturity: 'shipped', period: 'Dec 2026 - Present',
    summary: 'A live hotel procurement platform with about 200 users that moves buying out of registers and email. Quotes that took 5 to 7 weeks now arrive in about 7 days. I built its AI: a brochure parser, a plain-words project setup, a plan checker, supplier ranking, a quote advisor and an assistant that answers from the hotel’s own data.',
    stack: ['Python', 'Flask', 'React', 'TypeScript', 'Groq', 'AWS EC2'],
    links: [{ label: 'Live site', href: 'https://www.osvyn.asia', kind: 'site' }], linkNote: 'Company code, built at Astrapse Labs.',
    caseStudy: true,
  },
  {
    id: 'P81', slug: 'live-music-platform', featured: true, name: 'YaSalam', category: 'llm', also: ['agents', 'systems'], maturity: 'shipped', period: 'Dec 2026 - Present',
    summary: 'A live music platform with about 200 users that supports local artists in the UAE. I built its AI system from scratch and shipped it: Nour, a chatbot that cut support calls by about 40%, hands over to a person and learns from solved tickets, a recommendation engine, and a people search that reads plain sentences.',
    stack: ['Python', 'Django', 'Next.js', 'TypeScript', 'Groq', 'PostgreSQL'],
    links: [{ label: 'Live site', href: 'https://yasalam.music', kind: 'site' }], linkNote: 'Company code, built at Astrapse Labs.',
    caseStudy: true,
  },
  // Agents
  {
    id: 'P01', slug: 'settleai', featured: true, name: 'SettleAI', category: 'agents', maturity: 'deployed', period: 'Oct-Dec 2026',
    summary: 'Escrow for work that AI agents hire people to do. Agents scope the job, judge photo proof and propose dispute splits; a deterministic guard approves every payout, and every step becomes a signed receipt anyone can verify offline.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'MCP', 'PayPal APIs', 'Zod', 'Playwright'],
    links: [gh('settleai'), { label: 'Live demo', href: 'https://settleai-07ue.onrender.com', kind: 'demo' }], linkNote: 'Entry for the PayPal AI Hackathon 2026.',
    tests: '555 unit and integration tests and 13 browser tests.',
    caseStudy: true,
  },
  {
    id: 'P02', slug: 'toolforge', featured: true, name: 'ToolForge', category: 'agents', maturity: 'working', period: 'Sep-Dec 2026',
    summary: 'Point it at an OpenAPI spec and agents design an MCP server, test it against the live API and audit it for security problems, with a person approving the tool plan.',
    stack: ['Python', 'LangGraph', 'MCP', 'Pydantic', 'Typer', 'pytest'],
    links: [gh('ToolForge')], tests: '401 tests, run on Linux and Windows.', caseStudy: true,
  },
  {
    id: 'P03', slug: 'naman', name: 'Naman', category: 'agents', maturity: 'working', period: 'Sep-Dec 2026',
    summary: 'A voice agent on my laptop and phone, plus a team of parallel agents that find jobs, score them, apply on 12 job boards and company career pages by itself, send emails and read the replies. A supervisor agent checks every application before it goes out.',
    stack: ['Python', 'LangGraph', 'Groq', 'MCP', 'faster-whisper', 'Telegram', 'SQLite'],
    links: [{ label: 'Demo and architecture (code on request)', href: 'https://github.com/Mokshitsharma/Naman', kind: 'repo' }], tests: '1,796 passing pytest tests.',
    caseStudy: true,
  },
  {
    id: 'P04', slug: 'voicedesk', name: 'VoiceDesk', category: 'agents', maturity: 'deployed', period: 'Sep-Dec 2026',
    summary: 'A voice agent that bargains like a shopkeeper. Call T-Mart, a fictional store, from your browser and haggle in English: a deterministic engine picks every price, never below the seller’s floor, the language model only phrases it, and a guard checks every sentence before it is spoken.',
    stack: ['Node.js', 'Express', 'WebSocket', 'Groq Whisper', 'gpt-oss', 'MongoDB', 'TypeScript', 'Vite'],
    links: [gh('VoiceDesk'), { label: 'Live demo', href: 'https://voicedesk-vv03.onrender.com', kind: 'demo' }], tests: '171 backend tests.', caseStudy: true,
  },
  {
    id: 'P05', slug: 'dociq', name: 'docIQ', category: 'llm', maturity: 'deployed', period: 'Sep-Dec 2026',
    summary: 'Ask questions of contracts and invoices and get answers that cite the passage. A risk scan flags clauses; with no API key it quotes passages instead of failing.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Chroma', 'BullMQ', 'Next.js', 'Gemini', 'Groq'],
    links: [gh('docIQ'), { label: 'Live demo', href: 'https://doc-iq-rose.vercel.app', kind: 'demo' }], tests: '110 backend tests and a 16-check end-to-end script.', caseStudy: true,
  },
  // Applied ML
  {
    id: 'P17', slug: 'cricxai', name: 'CricXAI', category: 'llm', maturity: 'deployed', period: 'Aug-Dec 2026',
    summary: 'Recommends what to bowl next in an ODI, with dismissal probability, likely dismissal type, expected runs and SHAP reasons. Trained on 1.36 million real deliveries with leakage-safe features.',
    stack: ['Python', 'LightGBM', 'SHAP', 'FastAPI', 'Parquet', 'Docker', 'GitHub Actions'],
    links: [gh('CricXAI'), { label: 'Live demo', href: 'https://cricxai.streamlit.app', kind: 'demo' }], tests: '79 passing pytest tests.', relation: 'Replaced cricket-strategy-ai, an earlier pipeline that scraped ball-by-ball commentary and extracted shot type and bowling intent with NLP rules.', caseStudy: true,
  },
  {
    id: 'P18', slug: 'sensei-ai', name: 'Sensei AI', category: 'llm', maturity: 'deployed', period: 'Feb-Dec 2026',
    summary: 'A calibrated price-target probability and stock-ranking engine for 58 NSE stocks. Every evening a free GitHub Actions run publishes labels, target ladders with probabilities from 1 day to 6 months and SHAP reasons, then scores every matured call automatically. Grew out of a five-model signal platform (LSTM, temporal CNN, PPO, HMM, FinBERT).',
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'PyTorch', 'FinBERT', 'GitHub Actions', 'Next.js'],
    links: [gh('Sensei'), { label: 'Live site', href: 'https://sensei-1.vercel.app', kind: 'site' }], tests: '262 pytest tests.', caseStudy: true,
  },
  {
    id: 'P19', slug: 'ai-business-analytics', name: 'AI Business Analytics', category: 'llm', maturity: 'working', period: 'Aug 2026',
    summary: 'Upload a CSV and get cleaning, exploratory analysis, trained models, SHAP explanations and an LLM-written summary, packaged as an HTML and PDF report.',
    stack: ['Python', 'scikit-learn', 'SHAP', 'Gemini', 'FastAPI', 'Streamlit', 'ReportLab'],
    links: [gh('AI-Business-Analytics')], tests: '102 automated tests.', caseStudy: true,
  },
  {
    id: 'P22', slug: 'customer-churn-xai', name: 'Customer churn with explanations', category: 'llm', maturity: 'working', period: 'Mar 2026',
    summary: 'Predicts which customers will leave and explains each prediction in plain English with a retention suggestion, using XGBoost and SHAP. Tested separately on 970,960 real KKBox customers: ROC-AUC 0.834, against 0.782 for logistic regression.',
    stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit'], links: [gh('Customer-Churn-XAI')], tests: '22 automated tests.',
    relation: 'Third version, after a SHAP prototype and an exploratory notebook.',
  },
  {
    id: 'P72', slug: 'system-design-atlas', name: 'System Design Atlas', category: 'systems', maturity: 'deployed', period: 'Oct 2026',
    summary: 'Beginner-friendly tutorials on how apps like Uber, Netflix, IRCTC and Rapido could be designed: interactive workflow diagrams, failure views and capacity calculators, with every claim labelled Public, Inferred or Assumption.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zod', 'Vitest', 'Playwright'],
    links: [gh('System-Design-Atlas'), { label: 'Live site', href: 'https://sdatlas.vercel.app/', kind: 'site' }],
  },
  {
    id: 'P74', slug: 'ai-brand-assistant', name: 'AI Brand Assistant', category: 'llm', maturity: 'deployed', period: 'Dec 2026',
    summary: 'An AI brand strategist with a separate, persistent memory for every brand: it generates and refines a name, tagline and target audience, and a rolling summary keeps each brand’s context small. Brands survive reloads and redeploys in Postgres.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Groq', 'Neon Postgres', 'Vercel'],
    links: [gh('ai-brand-assistant'), { label: 'Live site', href: 'https://aibrandassistantms.vercel.app/', kind: 'site' }, { label: 'Video walkthrough', href: 'https://youtu.be/iWRPW5fnXOg', kind: 'demo' }],
    tests: '36 pytest tests with the LLM mocked, plus 3 Postgres tests.',
  },
  {
    id: 'P77', slug: 'molbhav', featured: true, name: 'MolBhav', category: 'agents', maturity: 'deployed', period: 'Dec 2026',
    summary: 'A voice bargaining coach for Indian shoppers in 10 Indian languages, Hinglish and English. Practise against a shopkeeper who bluffs, see afterwards which “final” prices were bluffs, then get help in a real shop. Built on Sarvam AI for the Sarvam Year-End Hackathon.',
    stack: ['Next.js', 'TypeScript', 'Sarvam AI', 'Vercel'],
    links: [gh('molbhav'), { label: 'Live demo', href: 'https://molbhav-six.vercel.app', kind: 'demo' }, { label: 'Video', href: 'https://youtu.be/sLsf9yYDIbo', kind: 'demo' }], tests: '367 passing tests.',
  },
  {
    id: 'P76', slug: 'ganitguru-exam', name: 'GanitGuru Exam', category: 'llm', maturity: 'working', period: 'Dec 2026',
    summary: 'An AI maths teacher for CBSE classes 6 to 8. It solves a question step by step, finds the first wrong step in the student’s working and explains it in English or Hindi. Teacher mode gives step marks and sends copies to a review queue.',
    stack: ['Python', 'FastAPI', 'OCR', 'pytest'], links: [gh('Ganitguru')], tests: '801 passing pytest tests.',
  },
  {
    id: 'P10', slug: 'routecore', name: 'RouteCore', category: 'systems', maturity: 'working', period: 'Sep 2026',
    summary: 'Route-optimisation and fleet-scheduling engine with a hand-built hash map, min-heap and k-d tree, Dijkstra, A* and 2-opt. No runtime dependencies.',
    stack: ['Java 17', 'Maven', 'JUnit'], links: [gh('RouteCore')], tests: '62 JUnit tests.', caseStudy: true,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

// First sentence of a summary, ending in exactly one full stop.
export const firstSentence = (text: string) => {
  const i = text.indexOf('. ');
  return i === -1 ? text : text.slice(0, i + 1);
};

// Production work first, then the strongest agent projects, then the rest by group.
const LEAD = ['logistics-marketplace', 'hotel-procurement', 'live-music-platform', 'settleai', 'molbhav', 'toolforge', 'dociq', 'voicedesk', 'naman', 'routecore', 'sensei-ai', 'cricxai', 'customer-churn-xai', 'ai-business-analytics', 'ai-brand-assistant', 'ganitguru-exam', 'system-design-atlas'];
export const projects: Project[] = [...allProjects].sort((a, b) => LEAD.indexOf(a.slug) - LEAD.indexOf(b.slug));
