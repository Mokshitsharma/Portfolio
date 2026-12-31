import type { Credential } from './types';

export const site = {
  url: 'https://mokshitsharma27.vercel.app',
  name: 'Mokshit Sharma',
};

export const profile = {
  name: 'Mokshit Sharma',
  headline: 'AI Engineer | Agentic AI',
  line: 'I build AI agents that do real work, safely.',
  proof: 'AI shipped to production on three platforms with real users.',
  location: 'Indore, India',
  availability: 'Available for internships and full-time roles, remote, hybrid or on-site in India',
  email: 'sharman48520@gmail.com',
  github: 'https://github.com/Mokshitsharma',
  linkedin: 'https://www.linkedin.com/in/mokshit-sharma-75b5ab305/',
  // The final résumé is still to come (31 Oct 2026); every download link hides itself while this is null.
  resume: null as string | null,
  intro:
    'I build AI agents that do real work, safely: the model proposes, code checks, and a person approves the risky step or sets the limits. I have shipped AI to production on three platforms with real users: a delivery marketplace I built from zero as founding engineer, a hotel procurement platform and a live-music platform. Behind the AI is full software engineering: system design, databases, operating systems, cloud on AWS, Java, and data structures and algorithms.',
};

export const education = {
  degree: 'Integrated B.Tech + M.Tech, Artificial Intelligence and Data Science',
  school: 'School of Data Science and Forecasting, Devi Ahilya Vishwavidyalaya, Indore',
  years: '2023 - 2028 (expected)',
  grade: 'CGPA 8.2',
  current: 'Year 4 of 5',
};

// Only credentials Mokshit has confirmed (31 Oct 2026; HackerRank, Google Data Analyst, Cloud AI Engineer and Edureka on 24 Dec 2026).
// Drive links are the copies the issuers sent, and `image` is that certificate. The last four have no copy on file yet. `about` says only what the title and issuer establish; no grades, ranks or syllabus claims.
export const credentials: Credential[] = [
  {
    title: '5-Day AI Agents Intensive', issuer: 'Kaggle and Google', date: 'Dec 2025', href: 'https://drive.google.com/file/d/1NmhjV9PXbdtnp09OdMNtMaizlODUNfke/view?usp=sharing',
    image: { src: '/images/certificates/google-kaggle-agents.webp', width: 1500, height: 925 },
    about: 'A five-day intensive course from Kaggle and Google on building AI agents.',
    related: ['settleai', 'toolforge', 'naman'],
  },
  {
    title: 'Generative AI Foundations: IT Integration with Generative AI', issuer: 'Infosys Springboard', date: 'Nov 2024', href: 'https://drive.google.com/file/d/1FGNt8vyrA4aseMvbjoMUgsXYuAgrszPy/view?usp=sharing',
    image: { src: '/images/certificates/infosys-genai.webp', width: 1500, height: 1060 },
    about: 'An Infosys Springboard course on generative AI and integrating it into IT systems.',
    related: ['dociq', 'ai-business-analytics'],
  },
  {
    title: 'Data Science Internship', issuer: 'Kangaroo Software Pvt. Ltd.', date: 'Oct 2025 to Jan 2026',
    image: { src: '/images/certificates/kangaroo-data-science.webp', width: 1060, height: 1500 },
    about: 'Completed the data science internship, from 10 October 2025 to 15 January 2026, working on live project modules.',
  },
  {
    title: 'Excel', issuer: 'Infosys Springboard', date: 'Nov 2024', href: 'https://drive.google.com/file/d/1C0E6VwPqfuZyaZkvkLYWOFl5JvfWJ48R/view?usp=sharing',
    image: { src: '/images/certificates/infosys-excel.webp', width: 1500, height: 1060 },
    about: 'An Infosys Springboard course in Microsoft Excel.',
  },
  { title: 'HackerRank 5-star: Python, SQL and C++', issuer: 'HackerRank', about: 'Five stars in the Python, SQL and C++ skill tracks.' },
  { title: 'Google Data Analyst', issuer: 'Google', about: 'A Google course in data analysis.' },
  { title: 'Cloud AI Engineer', issuer: 'Infosys Springboard', about: 'An Infosys Springboard course on cloud AI engineering.' },
  { title: 'AI Engineer', issuer: 'Edureka', about: 'An Edureka AI engineering course, completed with 92%.' },
];

export const inProgress = [
  { title: 'PayPal AI Hackathon 2026', detail: 'Entry: SettleAI. Judging ran from 1 to 15 December 2026.' },
];

// The engineering rules behind the agent work, each tied to where it shows up in code.
export const principles = [
  {
    title: 'The model proposes, code decides',
    body: 'Agents draft plans, judgements and dispute splits. Deterministic code checks them before anything irreversible happens, and no agent holds a tool that can move money on its own.',
    where: [{ label: 'SettleAI Mandate Guard', slug: 'settleai' }, { label: 'ToolForge plan check', slug: 'toolforge' }],
  },
  {
    title: 'Exact checks run before the model',
    body: 'Photo timestamps, GPS distance, duplicate-image hashes and schema validation of a tool plan are cheap and certain, so they run first. The model only sees what rules cannot settle, and when the two disagree, the rule wins.',
    where: [{ label: 'SettleAI proof checks', slug: 'settleai' }, { label: 'VoiceDesk price engine', slug: 'voicedesk' }],
  },
  {
    title: 'A person approves the risky step, or sets the limits',
    body: 'Approval is a step in the agent graph, not a line in a prompt. The run pauses, waits for a yes, and resumes without repeating tools that already ran. Where an agent acts alone, as Naman does with job applications, it stays inside limits I set: a daily cap, fixed hours and a claim check before each email.',
    where: [{ label: 'Naman approval node', slug: 'naman' }, { label: 'ToolForge review', slug: 'toolforge' }],
  },
  {
    title: 'It runs without keys, and it is measured',
    body: 'Every external service has a mock and every model a stub, so tests and demos run offline. Evaluation checks whether the system is right, including whether it refuses when it should.',
    where: [{ label: 'SettleAI ports and mocks', slug: 'settleai' }, { label: 'docIQ refusal evaluation', slug: 'dociq' }, { label: 'CricXAI versioned evaluations', slug: 'cricxai' }],
  },
];

// The photo in the opening story, cut out of its background so it stands on the page.
export interface Photo { src: string; alt: string; width: number; height: number }
export const heroPhoto: Photo = {
  src: '/images/me-hero.webp', width: 592, height: 751,
  alt: 'Mokshit Sharma, smiling in glasses and a black shirt, arms crossed.',
};
// The companion in the opening story and beside the map: Naman, my own voice agent, drawn as its on-screen orb.
export const companion = { name: 'Naman', slug: 'naman' };

