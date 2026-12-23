import type { CaseStudy } from './types';

// Long-form write-ups. Every figure here traces to code, a test file, an evaluation artefact or a public
// listing recorded in the career-research evidence registry. Diagrams are drawn from the code, not from screenshots.

const allCaseStudies: CaseStudy[] = [
  {
    slug: 'movigo',
    layout: 'production',
    title: 'Movigo: a live marketplace, and the AI layer that runs it',
    lede:
      'Movigo connects retailers and customers in Indore with drivers on two-, three- and four-wheelers. As its only engineer I built the product from zero, then added the data and AI layer on top: forecasting, cancellation-risk scoring, dispatch ranking and pricing, a voice calling agent, a support copilot and document verification.',
    context:
      'Retailers book a delivery, nearby drivers get a ringing offer, one driver wins it, and the booking is tracked live until a PIN confirms delivery. The operations team needs to change prices, zones and commission without waiting for an app release, and drivers work on low-end Android phones that kill background apps.',
    role:
      'Founding Engineer & Tech Lead since June 2026. I joined in April 2026 as App Developer and was promoted to Lead App Developer in May. I own the backend, the Flutter driver and retailer apps, the admin console, store releases and production support.',
    status: 'In production. Driver and retailer apps on Google Play (1K+ installs each in October 2026); retailer app on the App Store. The code is the company’s and private; the AI results here are as reported by Movigo for September and October 2026.',
    map: {
      title: 'System map',
      caption: 'Explanatory diagram drawn from the backend’s route groups and services. Not a screenshot.',
      groups: [
        { title: 'Clients', items: [{ name: 'Driver app', note: 'Flutter, Android' }, { name: 'Retailer app', note: 'Flutter, Android and iOS' }, { name: 'Admin console', note: 'Operations staff' }, { name: 'Owner panel', note: 'Next.js, business accounts' }] },
        { title: 'Node.js API', items: [{ name: 'Six route groups', note: 'app, admin, panel, analytics, field officer, public' }, { name: 'Dispatch loop', note: 'every 15 seconds' }, { name: 'Scheduled jobs', note: 'timeouts, wallets, referrals, reports' }] },
        { title: 'Services', items: [{ name: 'MongoDB', note: 'geo-indexed driver locations' }, { name: 'Pusher', note: 'live tracking and chat' }, { name: 'Razorpay', note: 'wallets and fees' }, { name: 'Firebase Cloud Messaging' }, { name: 'OSRM', note: 'road distances' }] },
      ],
    },
    decisions: [
      {
        title: 'One conditional write decides who gets the job',
        body: 'When several drivers accept the same booking, the accept handler updates the booking only if it is still pending. MongoDB applies that update atomically, so exactly one driver wins and everyone else is told the job is gone. Eligibility checks (KYC, wallet balance, vehicle type, no other active job) run before the write.',
      },
      {
        title: 'Pusher instead of Socket.IO',
        body: 'Live tracking and chat moved from Socket.IO to Pusher channels per driver, booking and chat, so real-time updates no longer depend on long-lived connections to the API server. The retailer app kept its old socket calls as no-ops during the move, so screens already in users’ hands did not have to change.',
      },
      {
        title: 'Business rules as data',
        body: 'Pricing slabs, commission, surge multipliers, zones and the dispatch radius live in a settings document behind a short cache that is cleared whenever an admin saves. Operations can change a price and see it on the next request, without an app release, and pricing reads fall from more than 100 a second to none within 60 seconds.',
      },
      {
        title: 'Road distance instead of straight lines',
        body: 'Dispatch first widened a straight-line search radius as a booking aged. In July 2026 it moved to a road-distance cutoff from OSRM, fetched in one distance-matrix call per booking instead of one call per driver, so drivers are not offered jobs that are close on a map but far by road.',
      },
    ],
    sections: [
      {
        heading: 'Applied ML in a live marketplace',
        body: ['Once the platform was stable, the work moved to the data on top of it. The models run in production and are tracked with MLflow and drift monitoring (reported).'],
        points: ['Demand forecasting', 'Cancellation-risk scoring before a booking is dispatched', 'Smart dispatch ranking of candidate drivers', 'Supply-aware surge pricing, aligned with Porter and Rapido', 'Fraud and churn detection', 'ETA correction'],
      },
      {
        heading: 'Voice AI and a support copilot',
        body: ['A voice calling agent answers general queries and hands over to a person when it should; it has handled 1,200+ calls and resolves 81% without one (reported). A RAG support copilot answers driver and retailer policy questions, also with human escalation.'],
      },
      {
        heading: 'Document verification',
        body: ['Driver onboarding documents go through OCR with checksum validation and a face match, and anything uncertain lands in a human-review queue. Identity data stays masked throughout (reported).'],
      },
      {
        heading: 'Payments without double charges',
        body: [
          'Wallet top-ups and fees go through Razorpay. Every payment confirmation is verified before anything is credited, and each payment is credited exactly once, even when a callback is retried.',
          'Drivers whose wallet falls below the configured minimum stop receiving bookings until they top up, with a gentler threshold for new two-wheeler drivers on trial rides.',
        ],
      },
      {
        heading: 'Keeping drivers reachable',
        body: [
          'Booking offers have to ring on cheap Android phones that aggressively kill background work. The driver app combines a location stream with a heartbeat, pauses duplicate location posts, and has an in-app guide for the battery settings of specific phone makers, with its own test.',
        ],
      },
      {
        heading: 'Releases and infrastructure',
        body: [
          'The driver and retailer apps ship to Google Play and the retailer app to the App Store, with iOS builds automated on Codemagic. The backend moved from a VPS to AWS (reported).',
        ],
      },
    ],
    facts: [
      { label: 'Cancellation rate', value: '40% to 12%', source: 'Reported by Movigo, September to October 2026' },
      { label: 'Daily bookings', value: 'About 140 to about 400', source: 'Reported by Movigo, September to October 2026' },
      { label: 'Price-match accuracy', value: '65% to 92% within a month', source: 'Reported by Movigo' },
      { label: 'Voice agent', value: '1,200+ calls, 81% resolved without a person', source: 'Reported by Movigo' },
      { label: 'API routes', value: '400+ across six route groups', source: 'Route declarations in the backend source, October 2026' },
      { label: 'Store presence', value: '2 apps on Google Play, 1 on the App Store', source: 'Public store listings, October 2026' },
      { label: 'Google Play installs', value: '1K+ per app', source: 'Public store listings, October 2026' },
    ],
    quality: [
      'The driver and retailer apps have tests for the fare calculator, the booking card, image upload and the battery-settings guide.',
      'Bookings, payments and wallet changes rely on atomic writes and idempotency flags, and admin actions are recorded in an audit log.',
    ],
    related: ['fieldops-ai', 'hyperlocal-marketplace'],
  },

  {
    slug: 'settleai',
    layout: 'agent',
    title: 'SettleAI: escrow that checks the work before the money moves',
    lede:
      'AI agents are starting to hire people for real-world jobs. SettleAI holds the money in PayPal, checks the proof of work with rules first and a vision model second, and lets only deterministic code release a payout. Every step becomes a signed receipt anyone can verify offline.',
    context:
      'Built for the PayPal AI Hackathon 2026 (judged 1 to 15 December 2026). Payers describe a job in plain language or let an agent hire on their behalf under a signed mandate; workers submit photo proof; admins review held cases and disputes.',
    role: 'Designed and built alone, from the specification to the admin console.',
    status: 'Live demo on the PayPal sandbox with test money. The whole flow runs end to end, from a signed mandate to a verified receipt.',
    flow: {
      title: 'From job to payout',
      caption: 'Explanatory diagram drawn from the codebase. Yellow marks stages where code or a person decides; the model only proposes.',
      stages: [
        { label: 'Payer signs a mandate', note: 'spending cap and scope', kind: 'human' },
        { label: 'Scoping agent', note: 'job to paid milestones', kind: 'model' },
        { label: 'Mandate Guard G1, G2', note: 'hire and fund allowed?', kind: 'rule' },
        { label: 'PayPal escrow', note: 'capture confirmed by webhook', kind: 'io' },
        { label: 'Rule checks on proof', note: 'EXIF time, GPS radius, duplicate photo, injection scan', kind: 'rule' },
        { label: 'Verification agent', note: 'judges what rules cannot', kind: 'model' },
        { label: 'Risk engine and challenge window', kind: 'rule' },
        { label: 'Mandate Guard G3', note: 'payout allowed?', kind: 'rule' },
        { label: 'Payout and signed receipt', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'No agent can move money', body: 'Agents can draft milestones, judge proof and propose a dispute split. Only a treasury service calls PayPal, and only after the guard allows it. The reference agent that hires through the MCP server can create and track jobs but cannot fund or pay.' },
      { title: 'Rules run first and win', body: 'Cheap, exact checks (photo timestamp, GPS distance, perceptual hash against earlier proofs, prompt-injection patterns including in EXIF text) run before the model sees anything. If a rule and the model disagree, the rule wins and the case goes to a person.' },
      { title: 'Money as a ledger, not a balance', body: 'Every movement is one balanced double-entry transaction in integer cents with an idempotency key, so a retried payout cannot post twice and escrow can never go negative. Webhooks are signature-checked, de-duplicated and safe against out-of-order delivery.' },
      { title: 'Two requests, one payment', body: 'I reproduced the race where two simultaneous cancellations, approvals or dispute settlements could each move money, then fixed it. Every money action now locks and claims its record before PayPal is called, and a refund’s request ID comes from what it is for, so repeating it is still one refund. A call that times out is parked for a person instead of being retried blindly.' },
      { title: 'Receipts you can check without trusting me', body: 'State changes are canonicalised (RFC 8785), hashed and signed (ES256 JWS) into a hash-linked chain. A command-line tool or the browser verify page checks a receipt offline; changing one byte breaks it and names the broken link.' },
      { title: 'Runs with zero keys', body: 'Payments, the LLM, storage, search and the clock all sit behind ports with a live adapter and a deterministic mock, so tests, demos and CI run without live accounts. The header always shows which mode is live.' },
    ],
    sections: [
      { heading: 'Agents', points: ['Scoping agent: turns a plain-language job into milestones with machine-checkable criteria; never invents amounts.', 'Verification agent: judges photo and text criteria that rules cannot settle.', 'Arbiter agent: proposes a dispute split and fault class; code enforces that release plus refund equals the disputed amount.', 'Every output is schema-validated, retried once with the error, then handed to a person.'] },
    ],
    quality: [
      '532 unit and integration tests and 13 browser tests, including double-submit tests for every money action, property tests for the ledger and a 50-way concurrency test that never overspends.',
      'Evaluation on scripted scenarios with stand-ins for PayPal and the model: 30 of 30 scenarios passed; 0 of 6 bad proofs paid; 0 of 10 out-of-mandate agent requests allowed; 50 of 50 single-field changes to a receipt caught.',
      'An evaluation harness with scripted scenarios and an accessibility pass with axe-core.',
    ],
    figures: [
      { src: '/images/settleai-held-duplicate.jpg', alt: 'SettleAI job page showing a milestone held because the proof photo was already used on another job, with the risk score breakdown.', caption: 'A reused photo is caught and held; no money moves. Demo with seeded data.', width: 1280, height: 1080 },
      { src: '/images/settleai-receipt-verified.jpg', alt: 'SettleAI receipt page listing nine verified checks, including signatures, mandate lineage and settlement conditions.', caption: 'A receipt verified in the browser. Demo with seeded data.', width: 1280, height: 910 },
      { src: '/images/settleai-admin.jpg', alt: 'SettleAI admin overview with escrow totals and a chart of money placed in escrow per day.', caption: 'Admin overview, shown with seeded demo data.', width: 1280, height: 850 },
    ],
    related: ['toolforge', 'naman'],
  },

  {
    slug: 'toolforge',
    layout: 'agent',
    title: 'ToolForge: agents that build, test and audit MCP servers',
    lede: 'Thousands of APIs have no Model Context Protocol server. ToolForge reads an OpenAPI spec, has an agent design the tools an assistant actually needs, generates the server, tests it against the live API and audits it for security problems.',
    context: 'For developers who want an agent to use an existing REST API. It runs as a command-line tool, as a web interface, or as an auditor for any MCP server, including ones it did not build.',
    role: 'Designed and built alone.',
    status: 'Working, as a command-line tool and a web interface. Three example builds are checked in with their scorecards.',
    flow: {
      title: 'Build pipeline',
      caption: 'Explanatory diagram of the LangGraph state machine. Failed checks loop back to the design stage.',
      stages: [
        { label: 'Read spec', note: 'deterministic parse; the endpoint list is ground truth', kind: 'rule' },
        { label: 'Design tools', note: 'agent picks endpoints and writes names', kind: 'model' },
        { label: 'Check plan', note: 'unknown endpoints or missing params go back', kind: 'rule' },
        { label: 'Human review', note: 'approve, reject or revise', kind: 'human' },
        { label: 'Generate server', note: 'spec strings escaped', kind: 'rule' },
        { label: 'Validate', note: 'load in a separate process', kind: 'rule' },
        { label: 'Live test', note: 'tester agent calls the real API', kind: 'model' },
        { label: 'Security audit and scorecard', kind: 'rule' },
      ],
    },
    decisions: [
      { title: 'Pass or fail comes from recorded calls', body: 'The tester agent chains real calls (list, take an id, fetch it). Whether a tool works is decided from the recorded responses, never from the model’s opinion. Failures caused by bad design send the plan back to the designer, two rounds by default.' },
      { title: 'A person approves the plan', body: 'The graph pauses with LangGraph interrupt() until someone approves, rejects or revises the tool plan. Unattended mode exists but needs an explicit flag that also allows write calls, so it is meant for sandbox APIs only.' },
      { title: 'A hostile spec cannot inject code', body: 'Every string from the spec goes into the generated server through repr(), and the audit flags hardcoded secrets, invisible characters, prompt injection in descriptions, destructive tools, plain-HTTP base URLs and unauthenticated writes.' },
    ],
    sections: [],
    facts: [
      { label: 'PokeAPI', value: '8 tools, 8 of 8 live calls passed, security 97/100', source: 'Live calls: examples/pokeapi/scorecard.json. Security: re-audited 23 December 2026' },
      { label: 'Swagger Petstore', value: 'The tester sent design bugs back to the designer, which fixed them on the second round; security 81/100', source: 'Live calls: examples/petstore/scorecard.json. Security: re-audited 23 December 2026' },
      { label: 'xkcd', value: '2 tools, 2 of 2 passed, security 87/100 (plain-HTTP URL flagged)', source: 'Live calls: examples/xkcd/scorecard.json. Security: re-audited 23 December 2026' },
    ],
    quality: ['All 18 real OpenAPI specs in the benchmark parse and produce a valid server, Stripe included: 1,887 endpoints in total.', 'Choosing which endpoints to expose, the LLM designer scores F1 0.642 against AI-written reference plans for 5 APIs; the offline rule-based designer scores 0.425.', 'On 39 newly planted, disguised flaws the auditor caught 21, with no false alarm on 18 clean look-alikes. It folds constants, decodes base64 and hex, and follows aliases without ever running the code.', '275 pytest tests on Linux and Windows, with linting and type checks in CI.', 'Every build writes a scorecard, the full call log and per-step timings.', 'A 102-endpoint spec fits a 16,000-character prompt budget, so builds run on free-tier models.'],
    related: ['settleai', 'naman'],
  },

  {
    slug: 'naman',
    layout: 'agent',
    title: 'Naman: a voice agent that asks before it acts',
    lede: 'A personal assistant for my laptop and phone. Say its wake word and it opens apps, controls Spotify, sets reminders, tracks tasks, searches for jobs with a fit score and can start coding builds. Anything that changes data waits for a yes.',
    context: 'Built for my own daily use, and drafted as an academic project. Voice, a terminal and a Telegram bot all reach the same agent.',
    role: 'Designed and built alone.',
    status: 'In daily use on my laptop and phone.',
    flow: {
      title: 'One request',
      caption: 'Explanatory diagram of the LangGraph agent. Approval is its own graph step.',
      stages: [
        { label: 'Wake word', note: 'offline Whisper; no audio leaves the laptop until called', kind: 'io' },
        { label: 'Skill router and planner', note: 'one model call picks tools and plans steps', kind: 'model' },
        { label: 'Approval node', note: 'data-changing tools wait for a yes', kind: 'human' },
        { label: 'Tools run once', kind: 'rule' },
        { label: 'Check each result', note: 'one alternative if a step fails', kind: 'model' },
        { label: 'Spoken reply', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'Approval as a separate node', body: 'A resumed LangGraph step re-runs from its start. If the pause lived inside the tool step, tools that had already run would run again. Collecting approvals in their own node first means every tool runs exactly once after a resume, and there is a test for it.' },
      { title: 'Free-tier economics', body: 'It runs on Groq’s free tier with retries and a sliding history window, and the router’s single call returns the plan as well, so multi-step requests cost no extra call.' },
      { title: 'Truth is checked by code', body: 'Automatic job emails and follow-ups pass a code verifier, not a model, right before they go out, and one with an unsupported claim is held. On a benchmark of 120 test sentences the verifier reaches precision 0.947 and recall 0.818.' },
      { title: 'Send only the tools a request needs', body: 'Its 66 tools sit in 12 skill packs, and only the packs a request needs are sent to the model: "volume 30" loads 22 of the 66 tool schemas, and obvious commands skip the router’s model call entirely. Templated emails cost no AI tokens at all.' },
    ],
    sections: [
      { heading: 'Job search pipeline', body: ['On a schedule, Naman collects openings from LinkedIn and Indian job boards including Internshala, Unstop and Shine, scores each one against my résumé and drafts outreach. By 19 October 2026 it had found 1,555 jobs.', 'It keeps requests down: a LinkedIn post’s age is decoded from its id, so posts older than seven days are skipped before they are fetched; company contacts and mail-server lookups are cached for 30 days; and quotas are learned from the providers’ own responses, with a chain of fallback models when one runs out.'] },
      { heading: 'A team of agents, running in parallel', body: ['In November 2026 the job search became a team of agents, each in its own thread: sourcing runs nine job sources in parallel on their own schedules, matching scores and routes every job, a draft pool keeps emails ready while one paced send lane goes out from my Gmail, a careers agent fills Greenhouse, Lever and Ashby forms and submits only clean ones, and an inbox agent reads replies and turns interviews into tasks.', 'They share SQLite work queues with atomic claims and leases, and one AI budget per provider. A supervisor restarts any agent that crashes, flags anything odd and sends a day report at 19:30. A kill switch, a bounce-rate pause, a daily send cap and fixed sending hours stay in force throughout.'] },
      { heading: 'It applies by itself, and checks itself first (v0.14, December 2026)', body: ['A browser agent applies in Chrome on Internshala, Naukri, Indeed, Unstop, Shine, Wellfound and six more boards, on company career pages and on Google Forms linked in posts. It moves, types and clicks at a person’s pace, fills the form, uploads the résumé, presses Submit and keeps a screenshot as proof. CAPTCHAs and one-time codes go to me.', 'An application supervisor checks every application first: a wrong role, a walk-in date that has passed, an unpaid internship or a company already applied to is stopped, and drafts and runs are audited again every 15 minutes. My verified résumé goes first; a tailored copy only when it matches below 50%, written from my facts only, with a one-page cover letter. It learns which sites get answers from people and tries them first, finds freshly funded startups, and sends a weekly skill-gap report.', 'Between 5 October and 22 December 2026 it sent 1,004 job emails and about 40 people and companies replied. Bounces fell from 9.5% early on to 4.9% in the last 14 days.'] },
      { heading: 'Control center and form filling', body: ['A local control center shows the agents, jobs, emails, a mailbox ledger of every job email in both inboxes, the pipeline and tasks. A Chrome extension fills application forms from my profile and saved answers in one click, learns new answers as I type them, and never submits on its own.'] },
      { heading: 'What it can do', points: ['Apps, windows, browser tabs, volume, brightness, screenshots, lock and shutdown', 'Spotify and YouTube playback, checked through Windows UI Automation', 'Reminders, routines, tasks and a weekly timetable', 'Job search with a fit score and reasons, tracked applications', 'Starting coding builds in a folder and showing the reports', 'Memory of facts and preferences, forgotten on request', 'Anything connected MCP servers provide'] },
    ],
    quality: ['1,473 passing pytest tests across voice, skills, MCP, the hub, memory, job outreach, the agents and the browser agent.', 'Answers are spoken sentence by sentence while the next sentence is synthesised, and the wake word runs on an offline Whisper model.', 'State lives in SQLite: memories and tasks, plus LangGraph checkpoints for conversations.'],
    related: ['toolforge', 'voicedesk'],
  },

  {
    slug: 'voicedesk',
    layout: 'agent',
    title: 'VoiceDesk: a voice agent that bargains, with rules setting the price',
    lede: 'Call a shop from your browser and haggle over the price. A deterministic engine decides every price, a language model only says it, and a guard checks each sentence before it is spoken. Callers can talk over it, as they would with a person.',
    context: 'Indian shops and wholesalers take the same bargaining call dozens of times a day. A bot that lets a model pick prices will sooner or later sell below cost, so this one never lets it. The live demo speaks English and sells for T-Mart, a fictional store.',
    role: 'Designed and built alone.',
    status: 'Live demo in the browser, running on free tiers only.',
    flow: {
      title: 'One turn of a call',
      caption: 'Explanatory diagram drawn from the code.',
      stages: [
        { label: 'Browser microphone', note: '16 kHz audio over WebSocket', kind: 'io' },
        { label: 'Speech to text', note: 'Groq Whisper, one request per utterance', kind: 'io' },
        { label: 'Rule parser', note: 'product, quantity, offer; the model only if rules cannot tell', kind: 'rule' },
        { label: 'Negotiation engine', note: 'picks the action and the exact price', kind: 'rule' },
        { label: 'Reply model', note: 'phrases the decision, streamed', kind: 'model' },
        { label: 'Sentence guard', note: 'wrong price or promise: swapped for a template', kind: 'rule' },
        { label: 'Speech', note: 'one sentence at a time; stops when the caller talks', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'The model never sets a price', body: 'The engine keeps the state of each product in the call and answers every offer with one action: quote, counter, hold, accept, final offer or walk away. Its concessions shrink towards the seller’s floor and never cross it.' },
      { title: 'Every sentence is checked before speech', body: 'The model is told the one price it may say, and that is not trusted. A guard reads each streamed sentence and replaces any that names another price or promises something the engine did not decide.' },
      { title: 'Interruptions work like a real call', body: 'When the caller talks over the agent, the browser stops speaking and the server cancels the model’s stream. The last second of the caller’s speech is kept, so their first words are not lost.' },
      { title: 'Keys are stored as hashes', body: 'A shop’s API key is shown once, when it is created. The database keeps only its SHA-256 hash.' },
    ],
    sections: [
      { heading: 'What the caller and the seller get', points: ['A live bill, with prices per kilogram for staples and per piece for packaged goods and electronics', 'Memory of returning callers: their open order, “add it to my order” and “same again”', 'Product details on request, and a last-price request passed to the owner', 'A behind-the-scenes panel showing what the rules understood, what the engine decided and what the guard changed'] },
      { heading: 'Where it started', body: ['VoiceDesk began as an appointment-booking receptionist. Price negotiation was first built as a separate Python prototype, then rebuilt in Node.js as the live app.'] },
    ],
    facts: [
      { label: 'Prices below the floor', value: '0 in 1,000,000 simulated negotiations', source: 'Pricing engine on the live demo’s catalogue, npm run eval:floor' },
      { label: 'End of speech detected to first sentence sent', value: 'Median 0.80 s', source: '29 turns with a recorded machine voice through live Groq services; excludes the 0.7 s silence wait and audio start' },
      { label: 'Calls handled at once', value: '20, with no errors', source: 'Load test with stand-in AI services' },
    ],
    quality: ['149 backend tests with 94% line coverage; a 3,000-negotiation floor check runs with every test run.'],
    related: ['naman', 'dociq'],
  },

  {
    slug: 'dociq',
    layout: 'agent',
    title: 'docIQ: answers that cite the page they came from',
    lede: 'Upload contracts, invoices or compliance documents and ask questions. Answers cite the passage they came from, a risk scan flags clauses worth a second look, and when no model key is set it quotes the best passages instead of failing.',
    context: 'For small teams that hold a lot of documents and no legal or finance analyst.',
    role: 'Designed and built alone.',
    status: 'Live demo on free hosting, and packaged with Docker Compose.',
    flow: {
      title: 'Question to cited answer',
      caption: 'Explanatory diagram drawn from the code.',
      stages: [
        { label: 'Upload', note: 'PDF or DOCX', kind: 'io' },
        { label: 'Parse, chunk, embed', note: 'optional queue on BullMQ and Redis', kind: 'rule' },
        { label: 'Search', note: 'BM25 keywords, vectors, or both fused', kind: 'rule' },
        { label: 'Answer with citations', note: 'Gemini or Groq, streamed', kind: 'model' },
        { label: 'Citation check', note: 'words and figures against the passage', kind: 'rule' },
        { label: 'Extractive fallback', note: 'no key: quote passages', kind: 'rule' },
      ],
    },
    decisions: [
      { title: 'Measure refusals, not only answers', body: 'The evaluation harness checks retrieval quality and whether the model declines when the documents do not contain the answer. A confident wrong answer about a contract is worse than no answer.' },
      { title: 'A citation has to earn its place', body: 'Each cited sentence is compared with the passage it points to: every figure must appear there, and most of its words. An answer that cites nothing is shown as uncited instead of being dressed up with every passage that was retrieved.' },
      { title: 'The simplest search won', body: 'Four search modes were compared on the same questions. Plain BM25 keyword search did best with the free embedder, so it is the default for new workspaces; vector, hybrid and rank fusion stay available.' },
      { title: 'Degrade instead of failing', body: 'Without Redis it ingests inline; without Chroma it searches in memory; without a model key it returns extractive answers. Every part of the demo runs on a laptop.' },
    ],
    sections: [],
    facts: [
      { label: 'Right passage in the top 5', value: '98.3% with BM25, up from 86.2% with vector search', source: '58 answerable questions on 5 public US government documents, used during development; eval re-run 23 December 2026' },
      { label: 'Injected instructions caught', value: '34 of 34 planted in documents', source: 'The project’s own planted set, with 0 false alarms on 1,088 normal sentences' },
      { label: 'End-to-end checks', value: '16 of 16 pass', source: 'Upload, ingestion, cited answers and the risk scan; run 23 December 2026' },
    ],
    quality: ['90 backend tests, run in CI with linting and the frontend build.', 'Every workspace has its own search index and a tenant-scoped lookup behind it, so results never cross workspaces.', 'A 16-check end-to-end script covering upload, ingestion, cited answers and the risk scan.'],
    related: ['voicedesk', 'settleai'],
  },

  {
    slug: 'refera',
    layout: 'engineering',
    title: 'Refera: referral commissions on an append-only ledger',
    lede: 'Affiliates refer people for loans, credit cards and insurance. Converted leads pay multi-level commissions, and affiliates who pass KYC withdraw their earnings. The interesting part is making the money impossible to quietly change.',
    context: 'A fintech referral product with an affiliate mobile app and an admin panel for the lead pipeline, KYC review, commission approval and payouts.',
    role: 'Designed and built alone: API, mobile app, admin panel and shared type contracts in one monorepo.',
    status: 'Works end to end: the affiliate app, the admin panel and the API.',
    decisions: [
      { title: 'The database refuses to rewrite history', body: 'Ledger entries are append-only: a database trigger rejects UPDATE and DELETE, and a CHECK constraint keeps balances at zero or above. A failed payout is reversed with a new credit, never by editing the old row.' },
      { title: 'Integer money', body: 'Amounts are stored in paise and commission rates in basis points, per product and per tier: tier 1 pays the referrer, tier 2 the person who invited them.' },
      { title: 'Concurrency on the user row', body: 'Withdrawals and commission credits lock the user’s row, so two simultaneous requests cannot both spend the same balance.' },
      { title: 'KYC data minimisation', body: 'Aadhaar numbers are never stored, and only masked identifiers ever leave the API.' },
    ],
    sections: [
      { heading: 'Admin panel', points: ['Lead pipeline, KYC review, commission approval and payouts in one place', 'An append-only audit log of admin actions', 'Confirmation before every consequential action'] },
    ],
    quality: ['50 API tests covering the commission engine, the referral flow and environment checks.'],
    related: ['hyperlocal-marketplace', 'settleai'],
  },

  {
    slug: 'routecore',
    layout: 'engineering',
    title: 'RouteCore: routing and scheduling from first principles',
    lede: 'A route-optimisation and fleet-scheduling engine in plain Java with no runtime dependencies. The hash map, heap and k-d tree are written by hand, and so are Dijkstra, A*, a nearest-neighbour tour with 2-opt improvement and a job scheduler.',
    context: 'A data-structures-and-algorithms project shaped by the routing problems at Movigo: nearest driver, shortest path, best visiting order.',
    role: 'Designed and built alone.',
    status: 'Complete first version, MIT licensed.',
    decisions: [
      { title: 'Benchmark against the obvious baseline', body: 'Each structure is compared with brute force or java.util on the same inputs, and the benchmark checks that the answers match before reporting speed.' },
      { title: 'A command-line interface over every algorithm', body: 'bench, dijkstra, astar, nn, route and schedule subcommands, with a hand-written JSON loader for inputs.' },
    ],
    sections: [],
    facts: [
      { label: 'Nearest neighbour at N = 100,000', value: 'k-d tree 3.92 ms vs brute force 1,601.66 ms (408x), answers match', source: 'Benchmark table in the README' },
      { label: 'Shortest paths', value: 'A* expands up to 200 times fewer nodes than Dijkstra', source: 'RouteCore benchmark' },
      { label: 'Tests', value: '47 JUnit tests in 8 suites', source: 'src/test/java' },
    ],
    quality: ['47 JUnit tests: hash map, min-heap, k-d tree, Dijkstra, A*, JSON loading, route optimiser and scheduler.'],
    related: ['movigo', 'cricxai'],
  },

  {
    slug: 'cricxai',
    layout: 'model',
    title: 'CricXAI: what to bowl next, and why',
    lede: 'For a given batter, bowler type and match situation, CricXAI scores every delivery a bowling side could bowl and returns a ranked recommendation with dismissal probability, likely dismissal type, expected runs and the reasons behind each number.',
    context: 'Cricket analysis for one-day internationals, trained on Cricsheet’s ball-by-ball data.',
    role: 'Designed and built alone.',
    status: 'Working first version on real data, with an API and a web console.',
    flow: {
      title: 'Data to recommendation',
      caption: 'Explanatory diagram of the training and serving pipeline.',
      stages: [
        { label: 'Cricsheet ODI data', note: '1,362,629 deliveries', kind: 'io' },
        { label: 'Leakage-safe features', note: 'only what is known before the ball', kind: 'rule' },
        { label: 'Three LightGBM models', note: 'grouped cross-validation by match', kind: 'model' },
        { label: 'Calibration', note: 'isotonic, for dismissal probability', kind: 'rule' },
        { label: 'Grid scoring', note: 'phase-weighted ranking', kind: 'rule' },
        { label: 'API with SHAP reasons', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'No peeking at the match being predicted', body: 'Every feature is computable before the delivery is bowled, and historical player statistics exclude the row’s own match. Dedicated tests fail if leakage creeps back in.' },
      { title: 'Validate by match, not by ball', body: 'Folds are grouped by match so deliveries from one game never sit on both sides of a split.' },
      { title: 'Versioned models', body: 'Each training run writes its metrics, an evaluation report and a SHAP background set, and an active pointer selects the version the API serves.' },
    ],
    sections: [],
    facts: [
      { label: 'Training data', value: '1,362,629 deliveries from 2,569 men’s ODIs', source: 'Cricsheet, 2002 to 2026' },
      { label: 'Dismissal probability', value: 'ROC-AUC 0.749, Brier score 0.0260', source: 'Evaluation report for the active model, 1,362,629 deliveries' },
      { label: 'Expected runs', value: 'Mean absolute error 0.867', source: 'Evaluation report for the active model' },
      { label: 'Data store', value: 'Parquet, about 15 times smaller than the CSV and about 10 times faster to load', source: 'Measured on the project’s own data' },
    ],
    quality: ['71 pytest tests, including leakage checks.', 'CI on GitHub Actions trains on a mock dataset with the same schema in about a minute.'],
    related: ['sensei-ai', 'routecore'],
  },

  {
    slug: 'fieldops-ai',
    layout: 'production',
    title: 'FieldOps: attendance and performance for a field team',
    lede: 'A three-part workforce platform for a field team of about twenty: a Flutter app for staff, a Next.js dashboard for managers and a TypeScript API behind both.',
    context: 'Built for Movigo’s field staff, who onboard drivers and retailers, log calls and collect payments across the city.',
    role: 'Designed and built alone.',
    status: 'Pilot build for Movigo’s field team: GPS attendance, background location and onboarding work end to end.',
    map: {
      title: 'Platform map',
      caption: 'Explanatory diagram drawn from the repository.',
      groups: [
        { title: 'Staff app (Flutter)', items: [{ name: 'GPS attendance' }, { name: 'Driver and retailer onboarding' }, { name: 'Call logs and payments' }, { name: 'Leaderboard and notices' }] },
        { title: 'API (TypeScript)', items: [{ name: '27-entity schema', note: 'Sequelize on MariaDB' }, { name: 'Socket.io updates' }, { name: 'Points engine' }] },
        { title: 'Manager dashboard (Next.js)', items: [{ name: 'Attendance and live map' }, { name: 'Expenses, salary and targets' }, { name: 'App configuration' }] },
      ],
    },
    decisions: [
      { title: 'Location that survives Android', body: 'An Android foreground service batches GPS points locally and retries uploads that fail, so attendance holds up on patchy connections and aggressive battery savers.' },
      { title: 'A points engine managers can tune', body: 'Twenty scorable actions (on-time check-in, driver onboarded, payment collected and so on) with weights stored in the database and monthly resets on a schedule, so the rules change without a deploy.' },
    ],
    sections: [],
    quality: ['GPS points are uploaded in one batch a minute instead of one request per point.'],
    related: ['movigo'],
  },

  {
    slug: 'hyperlocal-marketplace',
    layout: 'engineering',
    title: 'Hyperlocal Marketplace: an order that survives a server restart',
    lede: 'Customers order from local shops and riders deliver in about thirty minutes. Most of the work is in what happens when things go wrong: a shop ignores an order, a rider goes offline, a webhook races a button press, the server restarts mid-delivery.',
    context: 'A customer web app, a store dashboard and an operations API for a delivery marketplace in Indore, with payments and rider dispatch integrated.',
    role: 'Designed and built alone.',
    status: 'Working build; all 52 backend tests pass.',
    flow: {
      title: 'Order lifecycle',
      caption: 'Explanatory diagram of the order state machine. Each arrow is a conditional update that only applies if the order is still in the expected state.',
      stages: [
        { label: 'Placed', note: 'stock reserved atomically', kind: 'rule' },
        { label: 'Store confirmed', note: 'auto-cancel after 2 minutes', kind: 'human' },
        { label: 'Rider dispatched', note: 'retry after 180 s, escalate after 3', kind: 'rule' },
        { label: 'Picked up', kind: 'io' },
        { label: 'On the way', kind: 'io' },
        { label: 'Delivered', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'Transitions are compare-and-set', body: 'Every state change is an UPDATE ... WHERE status = expected, and each transition checks who is allowed to make it. A payment webhook racing a store click cannot apply twice.' },
      { title: 'Paid before visible', body: 'UPI and card orders only become real orders after the payment is captured, so shops never see unpaid orders; abandoned checkouts release their stock after fifteen minutes.' },
      { title: 'Recovery on boot', body: 'At startup every in-flight order is reconciled: stale ones are flagged for review, unassigned ones are re-dispatched and active rides re-attached. A watchdog repeats the check every minute, and the health endpoint reports it.' },
    ],
    sections: [],
    quality: ['52 backend tests, all passing when re-run on 19 October 2026, covering the state machine, checkout and payments, dispatch retry and escalation, restart recovery and webhooks.', 'Stock is reserved atomically and every state change is a conditional update.'],
    related: ['movigo', 'refera'],
  },

  {
    slug: 'sensei-ai',
    layout: 'model',
    title: 'Sensei: calibrated price targets with a public track record',
    lede: 'For 58 large NSE stocks, Sensei publishes every evening a label from Strong Bearish to Strong Bullish, a ladder of price targets with probabilities from 1 day to 6 months, an ATR stop, the chance of hitting the target before the stop, plain-English SHAP reasons and the stock’s own track record. Every call is saved and scored automatically when it matures.',
    context: 'Educational research for retail investors who want calibrated odds and an honest record, not a black-box tip. Not investment advice.',
    role: 'Designed and built alone between February and December 2026; v3 rebuilt the engine around calibration and audit.',
    status: 'Live pipeline: free GitHub Actions runs publish the calls to a data branch on weekday evenings, and a Sunday job writes the weekly report.',
    flow: {
      title: 'Evening pipeline',
      caption: 'Explanatory diagram drawn from the code.',
      stages: [
        { label: 'Prices and features', note: 'yfinance, NSE bhavcopy, corrected calendar', kind: 'io' },
        { label: 'Touch-probability models', note: 'LightGBM per horizon and level', kind: 'model' },
        { label: 'Isotonic calibration', note: 'fit inside each purged fold', kind: 'rule' },
        { label: 'Labels and target ladder', note: 'relative to the other 57 stocks', kind: 'rule' },
        { label: 'Save and score calls', note: 'matured calls scored automatically', kind: 'rule' },
        { label: 'Forecast card and Scorecard', note: 'Next.js', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'Rules written before the tests', body: 'Every experiment rule is committed to a pre-registration folder before it runs, and a six-month holdout is sealed in code, so results cannot be tuned after the fact.' },
      { title: 'A late call does not count', body: 'Each evening’s publish time is recorded with evidence anyone can check. A call that was not public before 09:15 IST on its first trading day is void: it stays on the page, marked late, and is left out of the headline score.' },
      { title: 'Audit with code that is not Sensei’s', body: 'Rebalances were recomputed from raw NSE bhavcopy files with independent code. The check found 19 sessions missing from the index series, which was then fixed in the engine. Leak tests shuffle labels, add lag and plant a random canary feature.' },
      { title: 'Validation that respects time', body: 'Three purged, embargoed time folds; costs of 0.15% per side including taxes, charges and slippage, and 0.30% as a stress case; Deflated Sharpe on every ranking trial.' },
    ],
    sections: [
      { heading: 'Where it started', body: ['Versions 1 and 2 combined a random forest, an LSTM, a temporal CNN, a PPO reinforcement-learning agent and a hidden Markov regime detector into one scored buy, sell or hold vote, with FinBERT news sentiment and SHAP explanations, as a Streamlit and a FastAPI plus Next.js app. Walk-forward testing of that platform led to the v3 rebuild around calibrated probabilities.'] },
    ],
    quality: ['36 of 45 horizon-and-level models meet the pre-registered bar in cross-validation: expected calibration error at most 0.03 and positive Brier skill.', '262 pytest tests, with tests, a security audit and data checks on GitHub Actions.', 'Leak tests: shuffled labels collapse the edge, and a future-price perturbation moves none of 79 features.'],
    related: ['cricxai', 'ai-business-analytics'],
  },

  {
    slug: 'ai-business-analytics',
    layout: 'model',
    title: 'AI Business Analytics: from a CSV to a written report',
    lede: 'Upload a business dataset and get cleaning, exploratory analysis, automatically trained models, SHAP explanations and an LLM-written summary, packaged as an HTML and PDF report.',
    context: 'For people who have a spreadsheet and a question but no analyst. The same pipeline runs from the command line, as a FastAPI service with background jobs, or in Streamlit.',
    role: 'Designed and built alone.',
    status: 'Working, as a command-line tool, an API with background jobs and a Streamlit app.',
    flow: {
      title: 'Report pipeline',
      caption: 'Explanatory diagram of the pipeline module.',
      stages: [
        { label: 'Upload', note: 'CSV, Excel or JSON', kind: 'io' },
        { label: 'Clean and profile', kind: 'rule' },
        { label: 'Exploratory analysis', kind: 'rule' },
        { label: 'Train and compare models', kind: 'model' },
        { label: 'SHAP explanations', kind: 'rule' },
        { label: 'Written summary', note: 'Gemini; a structured recap if unavailable', kind: 'model' },
        { label: 'HTML and PDF report', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'The report still ships without the LLM', body: 'If the model is unavailable, the summary falls back to a structured recap of the findings rather than failing the job.' },
      { title: 'One pipeline, three front doors', body: 'The command line, the API with background jobs the client polls, and Streamlit all call the same pipeline module.' },
    ],
    sections: [],
    quality: ['SHAP cost is bounded by explaining a 100-row sample, and analyses run as background jobs, so an upload never blocks a request.'],
    figures: [
      { src: '/images/ai-business-analytics-upload.jpg', alt: 'AI Business Analytics upload screen with a file drop zone and a list of what the report includes.', caption: 'The upload screen, running locally.', width: 1920, height: 640 },
    ],
    related: ['sensei-ai', 'cricxai'],
  },

  {
    slug: 'job-market-tracker',
    layout: 'model',
    title: 'job-market-tracker: what entry-level AI and data roles actually ask for',
    lede: 'A daily pipeline from the public job APIs of Greenhouse, Lever and Ashby into Parquet, DuckDB and dbt, answering which skills, tools and roles entry-level AI/ML, data science and data engineering postings ask for, with intervals that respect how postings cluster by company.',
    context: 'For anyone deciding what to learn next, me included, who wants numbers rather than impressions. The sample is the companies on a hand-picked list that post through these three systems.',
    role: 'Designed and built alone.',
    status: 'Working: the first live snapshot is collected, modelled and analysed; collection runs daily.',
    flow: {
      title: 'From job boards to findings',
      caption: 'Explanatory diagram drawn from the README and docs/architecture.md.',
      stages: [
        { label: 'Public job APIs', note: 'Greenhouse, Lever, Ashby', kind: 'io' },
        { label: 'Polite fetchers', note: 'one request per company', kind: 'rule' },
        { label: 'Bronze Parquet', note: 'raw snapshots, private', kind: 'io' },
        { label: 'DuckDB and dbt', note: 'staging, silver, gold, tests', kind: 'rule' },
        { label: 'Enrichment', note: 'role, seniority, skills, location', kind: 'rule' },
        { label: 'Statistics', note: 'cluster bootstrap, Kaplan-Meier', kind: 'rule' },
        { label: 'Streamlit and Power BI', kind: 'io' },
      ],
    },
    decisions: [
      { title: 'Intervals that respect companies', body: 'Postings from one company are not independent, so every share is reported with a company-cluster bootstrap interval, and cells with fewer than 5 postings or 3 companies are suppressed.' },
      { title: 'Snapshots, not a scrape of history', body: 'The APIs show only what is open today, so each day is stored as an immutable snapshot. Loads are idempotent and incremental, every run is logged, and time to close comes from Kaplan-Meier once postings start disappearing.' },
      { title: 'Rules you can audit', body: 'Role, seniority, skill and location come from documented rules, with a hand-labelling sample set up to measure their precision and recall.' },
      { title: 'Privacy by construction', body: 'Raw descriptions never enter the repository, email addresses and phone numbers are stripped before storage, and only suppressed aggregates are published.' },
    ],
    sections: [],
    facts: [
      { label: 'First snapshot', value: '10,876 postings from 52 companies', source: 'Run 20261028T032809Z, 27 October 2026' },
      { label: 'Data roles', value: '522', source: 'Same run; rule-based role labels' },
      { label: 'Most-asked skill in data roles', value: 'Python, in 72.8% of postings', source: '95% company-cluster bootstrap interval 68.0% to 77.4%; SQL 46.6%, LLMs 41.4%' },
    ],
    quality: ['41 pytest tests, and dbt tests for uniqueness, not-null, freshness and row-count anomalies.', 'An offline reproduce check runs the whole pipeline on synthetic and recorded fixtures with no network.'],
    related: ['olist-analytics', 'ai-business-analytics'],
  },

  {
    slug: 'dairy-collection-manager',
    layout: 'engineering',
    title: 'Dairy Collection Manager: settlements in one transaction',
    lede: 'A daily milk register for a collection centre. Each supplier’s milk is priced from a fat-based rate chart, advances are repaid in instalments, and settling a period happens in a single database transaction.',
    context: 'Milk collection centres still run on paper registers. This replaces the register for one owner.',
    role: 'Designed and built alone.',
    status: 'Working build on React, Supabase and Vercel; the source is on GitHub.',
    decisions: [
      { title: 'Arithmetic in the database', body: 'Quantity is litres plus millilitres, amounts are computed in SQL and rounded to paise, and a fat percentage between two rate-chart rows is interpolated.' },
      { title: 'Settlement as one function', body: 'Settling deducts instalments from the oldest open advance first, capped by the milk amount and the amount still owed, records the net payout and locks the settled entries, all in one transaction that can be reversed.' },
    ],
    sections: [],
    related: ['refera'],
  },
];

const CASE_ORDER = ['sensei-ai', 'cricxai', 'naman', 'toolforge', 'settleai', 'dociq', 'voicedesk', 'ai-business-analytics', 'job-market-tracker', 'movigo', 'refera', 'routecore', 'hyperlocal-marketplace', 'fieldops-ai', 'dairy-collection-manager'];
const caseRank = (slug: string) => { const i = CASE_ORDER.indexOf(slug); return i < 0 ? 99 : i; };
export const caseStudies: CaseStudy[] = [...allCaseStudies].sort((a, b) => caseRank(a.slug) - caseRank(b.slug));

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
