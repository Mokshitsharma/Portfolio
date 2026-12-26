import { projects } from './projects';

// The skills on the home page's floor, one ball each. A ball's size follows the number of projects behind it: those
// whose stack names the skill (`m`), plus the ones listed by hand (`also`) where the stack does not say it.

export const ballGroups = [
  { id: 'agents', title: 'AI agents and LLMs', colour: '#b79bff' },
  { id: 'ml', title: 'Machine learning', colour: '#4fd6c0' },
  { id: 'languages', title: 'Languages', colour: '#f0c15a' },
  { id: 'data', title: 'Data and BI', colour: '#5fb0ff' },
  { id: 'backend', title: 'Backend', colour: '#93d95b' },
  { id: 'apps', title: 'Web and mobile', colour: '#ff8ac2' },
  { id: 'cloud', title: 'Cloud and testing', colour: '#ff8f6b' },
] as const;

export type BallGroup = (typeof ballGroups)[number]['id'];
export interface Ball { name: string; group: BallGroup; projects: string[] }

const ball = (group: BallGroup, name: string, m: RegExp | null, also: string[] = []): Ball => {
  const found = projects.filter((p) => also.includes(p.slug) || (m && p.stack.some((s) => m.test(s))));
  if (!found.length) throw new Error(`skillBalls: no project behind "${name}"`);
  // The ones with a page of their own come first.
  return { name, group, projects: [...found.filter((p) => p.caseStudy), ...found.filter((p) => !p.caseStudy)].map((p) => p.slug) };
};

export const balls: Ball[] = [
  ball('agents', 'LangGraph', /langgraph/i),
  ball('agents', 'MCP', /^mcp/i, ['settleai', 'toolforge', 'naman']),
  ball('agents', 'RAG', null, ['dociq']),
  ball('agents', 'Tool calling', null, ['naman', 'settleai', 'disaster-response-agent']),
  ball('agents', 'Gemini', /gemini/i),
  ball('agents', 'Groq', /groq/i),
  ball('agents', 'Claude', /claude/i, ['disaster-response-agent']),
  ball('agents', 'Voice AI', null, ['voicedesk', 'naman', 'molbhav']),
  ball('ml', 'scikit-learn', /scikit/i),
  ball('ml', 'LightGBM', /lightgbm/i),
  ball('ml', 'XGBoost', /xgboost/i),
  ball('ml', 'SHAP', /shap/i),
  ball('ml', 'PyTorch', /pytorch/i),
  ball('ml', 'OpenCV', /opencv/i),
  ball('ml', 'NLP', null, ['sensei-ai', 'finsight', 'spam-detector']),
  ball('languages', 'Python', /^python/i),
  ball('languages', 'TypeScript', /typescript/i),
  ball('languages', 'SQL', /^sql$/i, ['zomato-sql', 'job-market-tracker']),
  ball('languages', 'Java', /^java\b/i, ['routecore']),
  ball('languages', 'R', /^r$/i),
  ball('data', 'pandas', /pandas/i),
  ball('data', 'Power BI', /power bi/i),
  ball('data', 'DuckDB', /duckdb/i, ['job-market-tracker']),
  ball('data', 'dbt', /^dbt/i),
  ball('data', 'Streamlit', /streamlit/i),
  ball('backend', 'Node.js', /node/i),
  ball('backend', 'FastAPI', /fastapi/i),
  ball('backend', 'Express', /express/i),
  ball('backend', 'PostgreSQL', /postgres/i),
  ball('backend', 'MongoDB', /mongo/i),
  ball('backend', 'Redis', /redis/i, ['dociq']),
  ball('backend', 'Web Sockets', /websocket|socket\.io|pusher/i),
  ball('apps', 'React', /^react( \d+)?$/i),
  ball('apps', 'Next.js', /next/i),
  ball('apps', 'Flutter', /flutter/i),
  ball('apps', 'Tailwind', /tailwind/i),
  ball('cloud', 'Docker', /docker/i, ['toolforge', 'cricxai', 'dociq']),
  ball('cloud', 'AWS', /aws/i, ['movigo']),
  ball('cloud', 'Vercel', /vercel/i),
  ball('cloud', 'GitHub Actions', /github actions/i),
  ball('cloud', 'Playwright', /playwright/i),
  ball('cloud', 'pytest', /pytest/i),
];
