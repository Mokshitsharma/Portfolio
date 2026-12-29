import type { Category, ExternalLink, Maturity, Project } from './types';

// Every published project. Ids match the career-research registry (E:\Career\career-research).
// Records that cannot be published accurately are kept out of the client bundle; see private/ (git-ignored).

const gh = (repo: string): ExternalLink => ({ label: 'Source on GitHub', href: `https://github.com/Mokshitsharma/${repo}`, kind: 'repo' });

export const categories: { id: Category; title: string; short: string; blurb: string }[] = [
  { id: 'ml', title: 'Applied machine learning', short: 'Machine learning', blurb: 'Models trained and evaluated on held-out data, with explanations a non-specialist can read.' },
  { id: 'agents', title: 'Agentic AI and tool use', short: 'Agentic AI', blurb: 'Agents that call real tools over MCP and LangGraph, with code checking every plan and a person approving the risky step.' },
  { id: 'llm', title: 'LLM engineering and RAG', short: 'LLMs and RAG', blurb: 'Retrieval, cited answers and structured output, measured on held-out questions, including whether the system refuses when it should.' },
  { id: 'voice', title: 'Voice AI', short: 'Voice AI', blurb: 'Real-time speech in and out: streaming recognition, fast paths before the model, and replies that stop when the caller talks.' },
  { id: 'data', title: 'Data science and engineering', short: 'Data', blurb: 'Pipelines into DuckDB, PostgreSQL and dbt, statistics with honest intervals, and dashboards in Power BI and Streamlit.' },
  { id: 'systems', title: 'Systems and backend engineering', short: 'Systems', blurb: 'Production backends, payments, ledgers and algorithms, with races, retries and restarts handled in code.' },
  { id: 'learning', title: 'Learning and early projects', short: 'Early work', blurb: 'Coursework, exercises and first projects, kept for the record.' },
];

// Status vocabulary. "Working" means it runs end to end.
export const maturityLabel: Record<Maturity, string> = {
  ended: 'Ran until Nov 2026',
  deployed: 'Deployed',
  working: 'Working',
  'in-progress': 'In development',
  prototype: 'Prototype',
  notebook: 'Notebook or script',
  coursework: 'Coursework',
};

const allProjects: Project[] = [
  // Ran in production, now shut down
  {
    id: 'P06', slug: 'movigo', name: 'Movigo logistics platform', category: 'systems', also: ['ml', 'llm', 'voice'], maturity: 'ended', period: 'Apr - Nov 2026',
    summary: 'A delivery marketplace in Indore that ran in production until November 2026, built end to end as its founding engineer, with a data and AI layer on top: demand forecasting, cancellation-risk scoring, dispatch ranking and pricing, a voice calling agent, a support copilot and document verification.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Flutter', 'Pusher', 'Razorpay', 'Firebase Cloud Messaging', 'OSRM'],
    links: [
      { label: 'Movigo Driver on Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.movigodriver', kind: 'store' },
      { label: 'Movigo Retailer on Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.movigocustomer', kind: 'store' },
      { label: 'Movigo Retailer on the App Store', href: 'https://apps.apple.com/in/app/movigo-retailer-app/id6793887251', kind: 'store' },
    ],
    linkNote: 'Company code.',
    tests: '8 Flutter test files across the driver and retailer apps.',
    caseStudy: true, featured: true,
  },
  {
    id: 'P07', slug: 'fieldops-ai', name: 'FieldOps', category: 'systems', maturity: 'prototype', period: 'May 2026',
    summary: 'Workforce platform for a field team of about 20: GPS attendance from an Android foreground service, driver and retailer onboarding, call logs, HR records and a points engine whose weights live in the database.',
    stack: ['TypeScript', 'Express', 'Sequelize', 'MariaDB', 'Socket.io', 'Next.js', 'Flutter'],
    links: [], linkNote: 'Private code.', caseStudy: true,
  },
  {
    id: 'P08', slug: 'whatsapp-bulk-sender', name: 'WhatsApp Bulk Sender', category: 'systems', maturity: 'working', period: 'Sep 2026',
    summary: 'Campaign tool for sending one message with an image to a contact list: upload CSV or XLSX, map the phone and name columns, send.',
    stack: ['Node.js', 'Express', 'JavaScript'], links: [gh('WhatsApp-Bulk-Sender')],
  },
  {
    id: 'P09', slug: 'hyperlocal-marketplace', name: 'Hyperlocal Marketplace', category: 'systems', maturity: 'working', period: 'Sep 2026',
    summary: 'Customers order from local Indore shops and riders deliver in about 30 minutes. The order state machine survives races, payment webhooks and server restarts.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Drizzle', 'Socket.io', 'React', 'Next.js', 'TypeScript'],
    links: [gh('Hyperlocal-Marketplace')], tests: '56 backend tests, all passing.', caseStudy: true,
  },

  // Agents
  {
    id: 'P01', slug: 'settleai', name: 'SettleAI', category: 'agents', maturity: 'deployed', period: 'Oct-Dec 2026',
    summary: 'Escrow for work that AI agents hire people to do. Agents scope the job, judge photo proof and propose dispute splits; a deterministic guard approves every payout, and every step becomes a signed receipt anyone can verify offline.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'MCP', 'PayPal APIs', 'Zod', 'Playwright'],
    links: [gh('settleai'), { label: 'Live demo', href: 'https://settleai-07ue.onrender.com', kind: 'demo' }], linkNote: 'Entry for the PayPal AI Hackathon 2026.',
    tests: '551 unit and integration tests and 13 browser tests.',
    caseStudy: true, featured: true,
  },
  {
    id: 'P02', slug: 'toolforge', name: 'ToolForge', category: 'agents', maturity: 'working', period: 'Sep-Dec 2026',
    summary: 'Point it at an OpenAPI spec and agents design an MCP server, test it against the live API and audit it for security problems, with a person approving the tool plan.',
    stack: ['Python', 'LangGraph', 'MCP', 'Pydantic', 'Typer', 'pytest'],
    links: [gh('ToolForge')], tests: '371 passing pytest tests, run on Linux and Windows.', caseStudy: true, featured: true,
  },
  {
    id: 'P03', slug: 'naman', name: 'Naman', category: 'agents', also: ['voice'], maturity: 'working', period: 'Sep-Dec 2026',
    summary: 'A voice agent on my laptop and phone, plus a team of parallel agents that find jobs, score them, apply on 12 job boards and company career pages by itself, send emails and read the replies. A supervisor agent checks every application before it goes out.',
    stack: ['Python', 'LangGraph', 'Groq', 'MCP', 'faster-whisper', 'Telegram', 'SQLite'],
    links: [{ label: 'Demo and architecture (code on request)', href: 'https://github.com/Mokshitsharma/Naman', kind: 'repo' }], tests: '1,796 passing pytest tests.',
    caseStudy: true, featured: true,
  },
  {
    id: 'P04', slug: 'voicedesk', name: 'VoiceDesk', category: 'voice', also: ['agents'], maturity: 'deployed', period: 'Sep-Dec 2026',
    summary: 'A voice agent that bargains like a shopkeeper. Call T-Mart, a fictional store, from your browser and haggle in English: a deterministic engine picks every price, never below the seller’s floor, the language model only phrases it, and a guard checks every sentence before it is spoken.',
    stack: ['Node.js', 'Express', 'WebSocket', 'Groq Whisper', 'gpt-oss', 'MongoDB', 'TypeScript', 'Vite'],
    links: [gh('VoiceDesk'), { label: 'Live demo', href: 'https://voicedesk-vv03.onrender.com', kind: 'demo' }], tests: '171 backend tests.', caseStudy: true,
  },
  {
    id: 'P05', slug: 'dociq', name: 'docIQ', category: 'llm', maturity: 'deployed', period: 'Sep-Dec 2026',
    summary: 'Ask questions of contracts and invoices and get answers that cite the passage. A risk scan flags clauses; with no API key it quotes passages instead of failing.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Chroma', 'BullMQ', 'Next.js', 'Gemini', 'Groq'],
    links: [gh('docIQ'), { label: 'Live demo', href: 'https://doc-iq-rose.vercel.app', kind: 'demo' }], tests: '90 backend tests and a 16-check end-to-end script.', caseStudy: true,
  },
  {
    id: 'P23', slug: 'disaster-response-agent', name: 'Disaster Response Agent', category: 'llm', maturity: 'prototype', period: 'Dec 2025',
    summary: 'A chat assistant for disaster safety that searches the web live through Claude tool use, gives evacuation guidance and keeps conversation memory.',
    stack: ['Python', 'Streamlit', 'Anthropic Claude API'], links: [gh('Disaster-Response-Assistant'), { label: 'Live app', href: 'https://disaster-management-ms.streamlit.app', kind: 'demo' }],
  },
  {
    id: 'P26', slug: 'founderlens-ai', name: 'FounderLens AI', category: 'llm', maturity: 'prototype', period: 'Dec 2025',
    summary: 'A founder uploads business data and gets trends, anomalies and recommendations back as structured JSON from an LLM.',
    stack: ['Python', 'Streamlit', 'Gemini', 'Plotly'], links: [gh('FounderLens-AI')],
  },

  // Applied ML
  {
    id: 'P17', slug: 'cricxai', name: 'CricXAI', category: 'ml', maturity: 'deployed', period: 'Aug-Dec 2026',
    summary: 'Recommends what to bowl next in an ODI, with dismissal probability, likely dismissal type, expected runs and SHAP reasons. Trained on 1.36 million real deliveries with leakage-safe features.',
    stack: ['Python', 'LightGBM', 'SHAP', 'FastAPI', 'Parquet', 'Docker', 'GitHub Actions'],
    links: [gh('CricXAI'), { label: 'Live demo', href: 'https://cricxai.streamlit.app', kind: 'demo' }], tests: '79 passing pytest tests.', relation: 'Replaced cricket-strategy-ai, an earlier pipeline that scraped ball-by-ball commentary and extracted shot type and bowling intent with NLP rules.', caseStudy: true, featured: true,
  },
  {
    id: 'P18', slug: 'sensei-ai', name: 'Sensei AI', category: 'ml', maturity: 'deployed', period: 'Feb-Dec 2026',
    summary: 'A calibrated price-target probability and stock-ranking engine for 58 NSE stocks. Every evening a free GitHub Actions run publishes labels, target ladders with probabilities from 1 day to 6 months and SHAP reasons, then scores every matured call automatically. Grew out of a five-model signal platform (LSTM, temporal CNN, PPO, HMM, FinBERT).',
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'PyTorch', 'FinBERT', 'GitHub Actions', 'Next.js'],
    links: [gh('Sensei'), { label: 'Live site', href: 'https://sensei-1.vercel.app', kind: 'site' }], tests: '262 pytest tests.', caseStudy: true,
  },
  {
    id: 'P19', slug: 'ai-business-analytics', name: 'AI Business Analytics', category: 'ml', maturity: 'working', period: 'Aug 2026',
    summary: 'Upload a CSV and get cleaning, exploratory analysis, trained models, SHAP explanations and an LLM-written summary, packaged as an HTML and PDF report.',
    stack: ['Python', 'scikit-learn', 'SHAP', 'Gemini', 'FastAPI', 'Streamlit', 'ReportLab'],
    links: [gh('AI-Business-Analytics')], caseStudy: true,
  },
  {
    id: 'P22', slug: 'customer-churn-xai', name: 'Customer churn with explanations', category: 'ml', maturity: 'working', period: 'Mar 2026',
    summary: 'Predicts which customers will leave and explains each prediction in plain English with a retention suggestion, using XGBoost and SHAP.',
    stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit'], links: [gh('Customer-Churn-XAI')],
    relation: 'Third version, after a SHAP prototype and an exploratory notebook.',
  },
  {
    id: 'P21', slug: 'customer-churn-shap-prototype', name: 'Customer churn SHAP prototype', category: 'ml', maturity: 'prototype', period: 'Mar 2026',
    summary: 'An explainer class comparing random forest and gradient boosting with SHAP, with a synthetic-data fallback.',
    stack: ['Python', 'scikit-learn', 'SHAP'], links: [], relation: 'Second version of the churn project.',
  },
  {
    id: 'P20', slug: 'customer-churn-eda', name: 'Customer churn analysis', category: 'ml', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Exploratory analysis of the Telco customer churn dataset.', stack: ['Python', 'pandas', 'Jupyter'],
    links: [], relation: 'First version of the churn project.',
  },
  {
    id: 'P25', slug: 'finsight', name: 'FinSight', category: 'ml', maturity: 'working', period: 'Feb 2026',
    summary: 'Measures how market events moved a stock: event-window returns, volatility and news sentiment on a dark Plotly dashboard.',
    stack: ['Python', 'Streamlit', 'Plotly', 'yfinance', 'NLTK'], links: [gh('Finsight')],
  },
  {
    id: 'P28', slug: 'credit-card-default', name: 'Credit card default', category: 'ml', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Default prediction on 30,000 UCI credit-card clients, comparing logistic regression, random forest and XGBoost.',
    stack: ['Python', 'scikit-learn', 'XGBoost'], links: [],
  },
  {
    id: 'P29', slug: 'credit-card-fraud', name: 'Credit card fraud detection', category: 'ml', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Fraud detection on a heavily imbalanced dataset with SMOTE and a random forest, judged on precision-recall rather than accuracy.',
    stack: ['Python', 'scikit-learn', 'imbalanced-learn'], links: [],
  },
  {
    id: 'P34', slug: 'kaggle-student-scores', name: 'Kaggle Playground: student scores', category: 'ml', maturity: 'notebook', period: 'Jan 2026',
    summary: 'Regression with heavy feature engineering, K-fold validation and a stacked ensemble of HistGradientBoosting and XGBoost under a ridge meta-model.',
    stack: ['Python', 'scikit-learn', 'XGBoost'], links: [gh('Kaggle-Competitions')],
  },
  {
    id: 'P35', slug: 'kaggle-diabetes', name: 'Kaggle Playground: diabetes', category: 'ml', maturity: 'notebook', period: 'Jan 2026',
    summary: 'Binary classification over 26 health features with a blended CatBoost and LightGBM model.', stack: ['Python', 'CatBoost', 'LightGBM'], links: [gh('Kaggle-Competitions')],
  },
  {
    id: 'P36', slug: 'product-recommender', name: 'Product recommender', category: 'ml', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Content-based recommendations for Amazon India products using TF-IDF and cosine similarity.', stack: ['Python', 'scikit-learn'], links: [],
  },
  {
    id: 'P37', slug: 'house-price-regressor', name: 'Tabular regressor', category: 'ml', maturity: 'notebook', period: 'Aug 2025',
    summary: 'A reusable scikit-learn pipeline that compares linear regression with a random forest, keeps the lower-RMSE model and saves it.',
    stack: ['Python', 'scikit-learn'], links: [],
  },
  {
    id: 'P30', slug: 'spam-detector', name: 'Spam mail detector', category: 'ml', maturity: 'notebook', period: 'Aug 2025',
    summary: 'TF-IDF text classifier comparing multinomial naive Bayes with a linear SVM, with column auto-detection and demo data.',
    stack: ['Python', 'scikit-learn'], links: [],
  },
  {
    id: 'P31', slug: 'sentiment-web-app', name: 'Sentiment web app', category: 'ml', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Paste any text and get its polarity, subjectivity and a label. A single-file Flask app on TextBlob.',
    stack: ['Python', 'Flask', 'TextBlob'], links: [],
  },
  {
    id: 'P33', slug: 'moodmate', name: 'MoodMate', category: 'ml', maturity: 'prototype', period: 'Jul 2025',
    summary: 'Facial emotion detection from a webcam or an uploaded image in a Streamlit app.', stack: ['Python', 'OpenCV', 'cvlib', 'Streamlit'], links: [],
  },
  {
    id: 'P52', slug: 'face-attendance', name: 'Face attendance', category: 'ml', maturity: 'working', period: 'Aug 2025',
    summary: 'Register faces from a webcam, recognise them live, log attendance to SQLite and export reports by date range.',
    stack: ['Python', 'face_recognition', 'OpenCV', 'SQLite'], links: [],
  },

  // Full-stack
  {
    id: 'P11', slug: 'refera', name: 'Refera', category: 'systems', maturity: 'working', period: 'Sep-Oct 2026',
    summary: 'Fintech referral platform: affiliates refer leads for loans and cards, conversions pay multi-level commissions into an append-only ledger, and KYC-verified affiliates withdraw earnings.',
    stack: ['React Native', 'Expo', 'Express 5', 'Prisma', 'PostgreSQL', 'React', 'TypeScript'],
    links: [gh('Refera')], tests: '50 API tests.', caseStudy: true, featured: true,
  },
  {
    id: 'P12', slug: 'dairy-collection-manager', name: 'Dairy Collection Manager', category: 'systems', maturity: 'working', period: 'Sep 2026',
    summary: 'Daily milk register for a collection centre: fat-based rate charts, supplier ledgers, advances repaid in instalments and one-transaction settlements.',
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL', 'Vercel'],
    links: [gh('Dairy-Collection-Manager')], caseStudy: true,
  },
  {
    id: 'P13', slug: 'community-platform', name: 'Community platform', category: 'systems', maturity: 'prototype', period: 'Mar 2026',
    summary: 'Member registry, events, matrimonial profiles, donations and an admin approval workflow for a community association.',
    stack: ['React', 'TypeScript', 'Firebase', 'Razorpay', 'Tailwind'], links: [],
  },
  {
    id: 'P14', slug: 'ride-booking-app', name: 'Ride booking app', category: 'systems', maturity: 'prototype', period: 'Apr 2026',
    summary: 'Booking flow with a wallet, driver dashboard and admin panel on real-time Firestore listeners and transactions.',
    stack: ['React', 'TypeScript', 'Firebase', 'Express'], links: [],
  },
  {
    id: 'P16', slug: 'seedsphere', name: 'SeedSphere', category: 'systems', maturity: 'prototype', period: 'Mar 2026',
    summary: 'Storefront for agricultural seeds with a catalogue, cart, wishlist and cart recommendations.',
    stack: ['React', 'TypeScript', 'Firebase'], links: [gh('SeedSphere')],
  },
  {
    id: 'P15', slug: 'portfolio', name: 'This website', category: 'systems', maturity: 'deployed', period: 'Mar-Dec 2026',
    summary: 'Prerendered React site with a project archive, case studies and a contact form backed by a serverless function.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'], links: [gh('Portfolio')],
  },

  // Algorithms and tools
  {
    id: 'P72', slug: 'system-design-atlas', name: 'System Design Atlas', category: 'systems', also: ['learning'], maturity: 'deployed', period: 'Oct 2026',
    summary: 'Beginner-friendly tutorials on how apps like Uber, Netflix, IRCTC and Rapido could be designed: interactive workflow diagrams, failure views and capacity calculators, with every claim labelled Public, Inferred or Assumption.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zod', 'Vitest', 'Playwright'],
    links: [gh('System-Design-Atlas'), { label: 'Live site', href: 'https://sdatlas.vercel.app/', kind: 'site' }],
  },
  {
    id: 'P73', slug: 'voicedesk-bargain', name: 'VoiceDesk Bargain (Python prototype)', category: 'voice', also: ['agents'], maturity: 'prototype', period: 'Dec 2026',
    summary: 'The first version of VoiceDesk’s price negotiation, in Python: "Riya" sells mobile accessories over a browser call, bargaining in English, Hindi or Hinglish, upselling bulk tiers and remembering returning buyers. Every price she says is chosen by deterministic Python; the language model only phrases it.',
    stack: ['Python', 'FastAPI', 'WebSocket', 'Silero VAD', 'Groq Whisper', 'gpt-oss', 'edge-tts', 'SQLite', 'HTMX'], links: [],
    tests: 'Unit, Hypothesis property and WebSocket end-to-end tests; the property test runs 400 random turn sequences and never sees a price below the floor.',
  },
  {
    id: 'P74', slug: 'ai-brand-assistant', name: 'AI Brand Assistant', category: 'llm', maturity: 'deployed', period: 'Dec 2026',
    summary: 'An AI brand strategist with a separate, persistent memory for every brand: it generates and refines a name, tagline and target audience, and a rolling summary keeps each brand’s context small. Brands survive reloads and redeploys in Postgres.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Groq', 'Neon Postgres', 'Vercel'],
    links: [gh('ai-brand-assistant'), { label: 'Live site', href: 'https://aibrandassistantms.vercel.app/', kind: 'site' }, { label: 'Video walkthrough', href: 'https://youtu.be/iWRPW5fnXOg', kind: 'demo' }],
    tests: '36 pytest tests with the LLM mocked, plus 3 Postgres tests.',
  },
  {
    id: 'P75', slug: 'leadscout', name: 'LeadScout', category: 'llm', also: ['agents'], maturity: 'working', period: 'Dec 2026',
    summary: 'Finds local businesses from a chat request such as "find 20 cafes near Vijay Nagar Indore", scores each lead with its reasons and writes a first pitch. Follow-up questions become read-only SQL over the saved leads, with an Excel download.',
    stack: ['Python', 'OpenStreetMap', 'BeautifulSoup', 'Gemini', 'SQL'], links: [], linkNote: 'Private code.',
  },
  {
    id: 'P77', slug: 'molbhav', name: 'MolBhav', category: 'voice', also: ['agents'], maturity: 'deployed', period: 'Dec 2026',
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
    stack: ['Java 17', 'Maven', 'JUnit'], links: [gh('RouteCore')], tests: '47 JUnit tests in 8 suites.', caseStudy: true, featured: true,
  },
  {
    id: 'P55', slug: 'stock-cli', name: 'Indian stock lookup (terminal)', category: 'systems', maturity: 'notebook', period: 'Jan 2026',
    summary: 'Look up any NSE stock with ticker autocomplete: live price, fundamentals and shareholding.', stack: ['Python', 'yfinance', 'prompt_toolkit'],
    links: [], relation: 'A Flask version also exists.',
  },
  {
    id: 'P56', slug: 'stock-website', name: 'Indian stock lookup (web)', category: 'systems', maturity: 'prototype', period: 'Jan 2025',
    summary: 'Flask version of the NSE stock lookup.', stack: ['Python', 'Flask', 'yfinance'], links: [],
  },
  {
    id: 'P57', slug: 'whatsapp-greetings', name: 'WhatsApp greetings', category: 'systems', maturity: 'notebook', period: 'Aug 2025',
    summary: 'Reads contacts from Excel and sends personalised messages through WhatsApp Web.', stack: ['Python', 'pandas', 'pywhatkit'],
    links: [],
  },
  {
    id: 'P58', slug: 'finance-tracker', name: 'Finance tracker', category: 'systems', maturity: 'notebook', period: 'Mar 2025',
    summary: 'Command-line income and expense log with a running summary, using only the standard library.', stack: ['Python'], links: [],
  },

  // Data and BI
  {
    id: 'P70', slug: 'job-market-tracker', name: 'job-market-tracker', category: 'data', maturity: 'working', period: 'Oct 2026',
    summary: 'A daily pipeline from the public Greenhouse, Lever and Ashby job APIs into Parquet, DuckDB and dbt, measuring which skills entry-level AI, data science and data engineering postings ask for, with company-cluster bootstrap intervals.',
    stack: ['Python', 'DuckDB', 'dbt', 'Parquet', 'Streamlit', 'Power BI'], links: [],
    tests: '41 pytest tests, plus dbt tests (unique, not-null, freshness, row-count anomalies).',
    caseStudy: true, featured: true,
  },
  {
    id: 'P71', slug: 'olist-analytics', name: 'olist-analytics', category: 'data', maturity: 'working', period: 'Oct 2026',
    summary: 'An analyst case study on the Olist e-commerce marketplace: a PostgreSQL 16 and dbt star schema with data-quality tests, a KPI tree with cohort retention, delivery-delay models with seller-cluster bootstrap intervals, a seller scorecard and an executive memo.',
    stack: ['Python', 'PostgreSQL', 'dbt', 'pandas', 'Power BI'], links: [],
    tests: '10 pytest tests and dbt tests on every mart.',
  },
  {
    id: 'P40', slug: 'paytm-dashboard', name: 'Paytm stock dashboard', category: 'data', maturity: 'notebook', period: 'Sep 2025',
    summary: 'Four-stage ETL lining up Paytm’s share price with competitors and market events, feeding two Power BI dashboards.', stack: ['Python', 'yfinance', 'Power BI'], links: [],
  },
  {
    id: 'P41', slug: 'nifty50-dashboard', name: 'NIFTY 50 dashboard', category: 'data', maturity: 'notebook', period: 'Sep 2025',
    summary: 'Fundamentals and price history for all 50 constituents, modelled in Power BI.', stack: ['Python', 'pandas', 'yfinance', 'Power BI'],
    links: [],
  },
  {
    id: 'P42', slug: 'nifty50-live', name: 'NIFTY 50 live feed', category: 'data', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Polls prices and fundamentals for all 50 stocks every minute into sheets a dashboard can read.', stack: ['Python', 'yfinance'], links: [],
  },
  {
    id: 'P43', slug: 'zomato-sql', name: 'Zomato SQL analysis', category: 'data', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Loads 9,551 restaurants from 15 countries into SQLite and answers questions with joins, CTEs and window functions.', stack: ['SQL', 'SQLite', 'pandas', 'Seaborn'],
    links: [gh('Zomato-SQL-EDA-Visualization')],
    // On the fix-first list (private/CONTENT_DECISIONS.md): stays in the archive, not featured anywhere.
    archiveOnly: true,
  },
  // P44 YouTube channel analysis is withheld until its API key is rotated and the repository and its history are
  // checked for exposed credentials.
  {
    id: 'P45', slug: 'bmw-sales', name: 'BMW sales analysis', category: 'data', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Exploratory analysis of worldwide BMW sales from 2010 to 2024 with a Power BI dashboard.', stack: ['pandas', 'Power BI'], links: [],
  },
  {
    id: 'P46', slug: 'lamborghini-sales', name: 'Lamborghini sales BI', category: 'data', maturity: 'notebook', period: 'Nov 2025',
    summary: 'BI on simulated dealership data: customers, vehicles, dealers and marketing campaigns.', stack: ['pandas', 'SQLite', 'Power BI'], links: [],
  },
  {
    id: 'P47', slug: 'zudio-eda', name: 'Zudio retail analysis', category: 'data', maturity: 'notebook', period: 'Feb 2026',
    summary: 'Exploratory analysis of Zudio sales data.', stack: ['pandas', 'Jupyter'], links: [], relation: 'An R version also exists.',
  },
  {
    id: 'P48', slug: 'zudio-r', name: 'Zudio sales analytics in R', category: 'data', maturity: 'prototype', period: 'Mar 2026',
    summary: 'A numbered R pipeline from loading and cleaning through feature engineering to model training and prediction.', stack: ['R', 'tidyverse', 'caret', 'xgboost'], links: [],
  },
  {
    id: 'P49', slug: 'quick-commerce-inventory', name: 'Quick-commerce inventory', category: 'data', maturity: 'notebook', period: 'Jan 2026',
    summary: 'Cleans Zepto inventory data and reports items running low.', stack: ['pandas'], links: [],
  },
  {
    id: 'P50', slug: 'eda-toolkit', name: 'EDA script', category: 'data', maturity: 'notebook', period: 'Oct 2025',
    summary: 'Exploratory analysis for any CSV: summary statistics, bar and scatter charts and a correlation heatmap.', stack: ['pandas', 'matplotlib'],
    links: [],
  },

  // Learning
  {
    id: 'P53', slug: 'face-detection', name: 'Face detection', category: 'learning', maturity: 'notebook', period: 'Feb 2025',
    summary: 'Real-time webcam face detection with Haar cascades.', stack: ['Python', 'OpenCV'], links: [],
  },
  {
    id: 'P54', slug: 'motion-detection', name: 'Motion detection', category: 'learning', maturity: 'notebook', period: 'May 2025',
    summary: 'Highlights moving objects with MOG2 background subtraction and contours.', stack: ['Python', 'OpenCV'], links: [],
  },
  {
    id: 'P38', slug: 'digit-classifier', name: 'Handwritten digit classifier', category: 'learning', maturity: 'notebook', period: 'Feb 2025',
    summary: 'An SVM on scikit-learn’s digits dataset with visualised predictions.', stack: ['Python', 'scikit-learn'], links: [],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

// First sentence of a summary, ending in exactly one full stop.
export const firstSentence = (text: string) => {
  const i = text.indexOf('. ');
  return i === -1 ? text : text.slice(0, i + 1);
};

// AI/ML work leads everywhere projects are listed; software and product work comes after it.
const LEAD = ['sensei-ai', 'cricxai', 'naman', 'toolforge', 'settleai', 'dociq', 'molbhav', 'voicedesk', 'voicedesk-bargain', 'ai-brand-assistant', 'ai-business-analytics', 'customer-churn-xai'];
const AREA: Record<string, number> = { ml: 0, agents: 1, llm: 2, voice: 3, data: 4, learning: 5, systems: 6 };
const rank = (x: Project) => {
  const i = LEAD.indexOf(x.slug);
  return i >= 0 ? i : 100 + AREA[x.category] * 100;
};
export const projects: Project[] = allProjects
  .map((x, i) => ({ x, i }))
  .sort((a, b) => rank(a.x) - rank(b.x) || a.i - b.i)
  .map(({ x }) => x);
