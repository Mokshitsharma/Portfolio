import type { SkillGroup } from './types';

// Every skill links to the projects that use it.
export const skillGroups: SkillGroup[] = [
  {
    id: 'agents',
    title: 'AI agents and LLM applications',
    intro: 'Agents with real tools, typed outputs, approval steps and offline test doubles.',
    skills: [
      { name: 'LangGraph state machines, interrupts and checkpoints', projects: ['toolforge', 'naman'] },
      { name: 'Model Context Protocol servers and clients', projects: ['settleai', 'toolforge', 'naman'] },
      { name: 'Tool calling and multi-step planning', projects: ['naman', 'settleai', 'toolforge'] },
      { name: 'Human approval inside the agent loop', projects: ['naman', 'toolforge', 'settleai'] },
      { name: 'Structured output with Zod and Pydantic', projects: ['settleai', 'toolforge'] },
      { name: 'Retrieval with citations and refusal evaluation', projects: ['dociq'] },
      { name: 'Real-time voice: streaming speech-to-text and text-to-speech', projects: ['voicedesk', 'naman', 'molbhav'] },
      { name: 'Fine-tuning a small language model with QLoRA', projects: ['toolforge'] },
      { name: 'Groq, Gemini and Sarvam AI APIs', projects: ['settleai', 'naman', 'dociq', 'molbhav', 'ai-business-analytics', 'ai-brand-assistant'] },
      { name: 'Mock adapters and offline model stubs', projects: ['settleai', 'toolforge', 'dociq'] },
    ],
  },
  {
    id: 'ml',
    title: 'Machine learning',
    intro: 'Models with honest evaluation and explanations a non-specialist can read.',
    skills: [
      { name: 'Gradient boosting: LightGBM and XGBoost', projects: ['sensei-ai', 'cricxai', 'customer-churn-xai'] },
      { name: 'SHAP explanations', projects: ['cricxai', 'sensei-ai', 'ai-business-analytics', 'customer-churn-xai'] },
      { name: 'Leakage-safe features, grouped cross-validation, calibration', projects: ['cricxai', 'sensei-ai'] },
      { name: 'scikit-learn pipelines', projects: ['ai-business-analytics', 'sensei-ai', 'customer-churn-xai'] },
      { name: 'pandas and NumPy', projects: ['cricxai', 'ai-business-analytics', 'customer-churn-xai'] },
      { name: 'PyTorch sequence models (LSTM, temporal CNN)', projects: ['sensei-ai'] },
      { name: 'Reinforcement learning with Stable-Baselines3', projects: ['sensei-ai'] },
      { name: 'NLP: FinBERT sentiment', projects: ['sensei-ai'] },
    ],
  },
  {
    id: 'foundations',
    title: 'Software engineering',
    intro: 'Java, data structures and system design, written from first principles.',
    skills: [
      { name: 'Java', projects: ['routecore'] },
      { name: 'Hand-built hash map, heap and k-d tree', projects: ['routecore'] },
      { name: 'Graph search: Dijkstra, A*, 2-opt', projects: ['routecore'] },
      { name: 'System design: workflows, failure views and capacity', projects: ['system-design-atlas'] },
      { name: 'Concurrency-safe writes and state machines', projects: ['movigo', 'settleai', 'naman'] },
      { name: 'Ledgers, idempotency and signed receipts', projects: ['settleai'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and real-time systems',
    intro: 'APIs that handle money, races and restarts.',
    skills: [
      { name: 'Node.js and Express', projects: ['movigo', 'voicedesk', 'dociq'] },
      { name: 'Python and FastAPI', projects: ['cricxai', 'ai-business-analytics', 'ai-brand-assistant', 'ganitguru-exam'] },
      { name: 'TypeScript, React and Next.js', projects: ['settleai', 'molbhav', 'system-design-atlas', 'dociq'] },
      { name: 'Pusher and WebSockets', projects: ['movigo', 'voicedesk'] },
      { name: 'Payments and webhooks: Razorpay, PayPal', projects: ['movigo', 'settleai'] },
      { name: 'Scheduled jobs and background queues', projects: ['movigo', 'dociq', 'naman'] },
    ],
  },
  {
    id: 'data-stores',
    title: 'Databases',
    intro: '',
    skills: [
      { name: 'PostgreSQL and SQL', projects: ['settleai', 'ai-brand-assistant'] },
      { name: 'MongoDB with geospatial queries', projects: ['movigo', 'voicedesk', 'dociq'] },
      { name: 'SQLite', projects: ['naman'] },
      { name: 'Chroma and Redis', projects: ['dociq'] },
    ],
  },
  {
    id: 'delivery',
    title: 'Cloud, delivery and testing',
    intro: '',
    skills: [
      { name: 'Docker and GitHub Actions', projects: ['toolforge', 'cricxai', 'dociq'] },
      { name: 'Vercel and serverless functions', projects: ['molbhav', 'ai-brand-assistant'] },
      { name: 'pytest, Vitest, JUnit, Playwright', projects: ['naman', 'settleai', 'routecore'] },
      { name: 'Play Store and App Store releases', projects: ['movigo'] },
    ],
  },
];
