import type { SheetSpec } from './architecture';

// Architecture sheets for the case studies, laid out by `sheet()` in architecture.ts. Each component, connection
// and walkthrough step restates the project's case study (caseStudies.ts) and was checked against its code on
// 30 Oct 2026; `source` names where it lives. Nothing here goes beyond what those records establish.

export const sheets: SheetSpec[] = [
  {
    slug: 'logistics-marketplace',
    title: 'How a Movigo booking moves',
    caption: 'Drawn from the backend’s routes, cron jobs and services. Company code: components only, no internals.',
    main: [
      { id: 'retailer', label: 'Retailer app', sub: 'Flutter, Android and iOS', kind: 'io', what: 'Retailers and customers book a delivery and follow it live until a PIN confirms it.', io: { in: 'Pickup, drop and vehicle type', out: 'A booking request' }, source: 'Retailer_app_android, Retailer_app_ios' },
      { id: 'api', label: 'Node.js API', sub: 'six route groups', kind: 'rule', what: 'The backend behind every app and console: more than 400 routes in six groups (app, admin, panel, analytics, field officer, public).', io: { in: 'Requests from the apps and consoles', out: 'Bookings, prices, wallet changes' }, source: 'Backend/src/routes' },
      { id: 'dispatch', label: 'Dispatch loop', sub: 'every 15 seconds', kind: 'rule', what: 'Finds eligible drivers for each pending booking and offers it to them.', io: { in: 'Pending bookings, driver locations', out: 'Ringing offers to nearby drivers' }, why: 'In July 2026 dispatch moved from a straight-line radius to a road-distance cutoff, fetched in one distance-matrix call per booking, so drivers are not offered jobs that are close on a map but far by road.', source: 'Backend/src/cron/bookingDispatcher.js' },
      { id: 'driver', label: 'Driver app', sub: 'Flutter, Android', kind: 'io', what: 'Drivers receive a ringing offer and accept it. The app keeps location flowing on low-end phones that kill background work.', io: { in: 'Offers', out: 'Accept, location, delivery PIN' }, why: 'It combines a location stream with a heartbeat, pauses duplicate location posts, and guides drivers through the battery settings of specific phone makers.', source: 'Drivers_app' },
      { id: 'accept', label: 'Accept', sub: 'one conditional write', kind: 'rule', what: 'When several drivers accept the same booking, exactly one wins.', io: { in: 'Accept requests', out: 'One assigned driver; the rest told the job is gone' }, why: 'The booking is updated only if it is still pending, and MongoDB applies that atomically. Eligibility (KYC, wallet balance, vehicle type, no other active job) is checked before the write.', source: 'the app route group’s booking handlers' },
      { id: 'live', label: 'Live tracking', sub: 'Pusher channels', kind: 'external', what: 'Live location and chat for the booking, on channels per driver, booking and chat.', io: { in: 'Driver location, chat', out: 'Updates to the retailer app' }, why: 'Moving from Socket.IO to Pusher means real-time updates no longer depend on long-lived connections to the API server.', source: 'Backend/src/socket.js and the Pusher service' },
    ],
    side: [
      { of: 'api', dir: 'out', node: { id: 'mongo', label: 'MongoDB', sub: '40 models, geo-indexed', kind: 'store', what: 'Bookings, users, wallets and geo-indexed driver locations, across 40 Mongoose models.', source: 'Backend/src/models' } },
      { of: 'api', dir: 'out', above: true, node: { id: 'razorpay', label: 'Razorpay', sub: 'wallets and fees', kind: 'external', what: 'Wallet top-ups and fees. Every payment confirmation is verified before anything is credited, and each payment is credited exactly once, even when a callback is retried.' } },
      { of: 'dispatch', dir: 'in', node: { id: 'settings', label: 'Settings', sub: 'business rules as data', kind: 'store', what: 'Pricing slabs, commission, surge multipliers, zones and the dispatch radius, in one settings document.', why: 'Operations change a price and see it on the next request, without an app release. A short cache cleared on every admin save takes pricing reads from more than 100 a second to none within 60 seconds.' } },
      { of: 'dispatch', dir: 'in', above: true, node: { id: 'osrm', label: 'OSRM', sub: 'road distances', kind: 'external', what: 'Road distances between the pickup and candidate drivers, in one distance-matrix call per booking.' } },
    ],
    walkthroughs: [
      {
        id: 'booking', title: '“Send a parcel across town”', steps: [
          { node: 'retailer', say: 'A retailer books a delivery.' },
          { node: 'api', say: 'The API prices it from the current settings and stores the booking.' },
          { node: 'mongo', say: 'The booking is saved as pending.' },
          { node: 'api', say: 'The booking waits for the dispatch loop.' },
          { node: 'dispatch', say: 'Within 15 seconds the loop picks it up and asks OSRM for road distances to nearby drivers.' },
          { node: 'driver', say: 'Eligible drivers get a ringing offer.' },
          { node: 'accept', say: 'Two drivers accept at once; the conditional write lets exactly one win.' },
          { node: 'live', say: 'The retailer follows the driver live until the PIN confirms delivery.' },
        ],
      },
      {
        id: 'topup', title: '“A driver tops up their wallet”', steps: [
          { node: 'api', say: 'The driver starts a top-up from the app.' },
          { node: 'razorpay', say: 'Razorpay takes the payment.' },
          { node: 'api', say: 'The confirmation is verified before anything is credited.' },
          { node: 'mongo', say: 'The wallet is credited exactly once, even if the callback is retried.' },
        ],
      },
    ],
  },

  {
    slug: 'settleai',
    title: 'From job to payout',
    caption: 'Drawn from src/core: agents, checks, services and the PayPal adapter. Models only propose; code or a person decides.',
    main: [
      { id: 'mandate', label: 'Signed mandate', sub: 'cap and scope', kind: 'human', what: 'The payer, or an agent hiring on their behalf, signs a mandate with a spending cap and a scope.', source: 'src/core/mandates (canonical.ts, jws.ts)' },
      { id: 'scoping', label: 'Scoping agent', sub: 'job to milestones', kind: 'model', what: 'Turns a plain-language job into paid milestones with machine-checkable criteria.', why: 'It never invents amounts. Its output is schema-validated, retried once with the error, then handed to a person.', source: 'src/core/agents/scoping' },
      { id: 'guard12', label: 'Mandate Guard', sub: 'G1, G2: hire and fund?', kind: 'rule', what: 'Checks that hiring and funding stay inside the mandate before any money is placed.', source: 'src/core/services/guard.ts' },
      { id: 'escrow', label: 'PayPal escrow', sub: 'capture by webhook', kind: 'external', what: 'The money is held in PayPal; capture is confirmed by webhook.', why: 'Webhooks are signature-checked, de-duplicated and safe against out-of-order delivery.', source: 'src/core/adapters/paypal, services/webhooks.ts' },
      { id: 'rules', label: 'Rule checks', sub: 'EXIF, GPS, hash, injection', kind: 'rule', what: 'Exact checks on the proof: photo timestamp, GPS distance, a perceptual hash against earlier proofs, and prompt-injection patterns, including in EXIF text.', why: 'Rules run first and win. If a rule and the model disagree, the case goes to a person.', source: 'src/core/checks' },
      { id: 'verify', label: 'Verification agent', sub: 'judges what rules cannot', kind: 'model', what: 'Judges photo and text criteria that the rules cannot settle.', source: 'src/core/agents/verification' },
      { id: 'risk', label: 'Risk engine', sub: 'and challenge window', kind: 'rule', what: 'Scores the case and holds it through a challenge window before release.', source: 'src/core/policy/risk.ts' },
      { id: 'guard3', label: 'Mandate Guard', sub: 'G3: payout allowed?', kind: 'rule', what: 'The last check before money moves.', why: 'No agent can move money. Only the treasury service calls PayPal, and only after the guard allows it.', source: 'src/core/services/guard.ts, treasury.ts' },
      { id: 'payout', label: 'Payout and receipt', sub: 'signed, verifiable offline', kind: 'io', what: 'The worker is paid and the state change becomes a signed receipt.', why: 'Receipts are canonicalised (RFC 8785), hashed and signed (ES256 JWS) into a hash-linked chain. They verify offline in 81 ms; changing one byte breaks the chain and names the broken link.', source: 'src/core/services/receipts.ts' },
    ],
    side: [
      { of: 'rules', dir: 'in', node: { id: 'worker', label: 'Worker', sub: 'submits photo proof', kind: 'io', what: 'The person doing the job submits photo proof for each milestone.' } },
      { of: 'payout', dir: 'out', node: { id: 'ledger', label: 'Ledger', sub: 'double-entry, integer cents', kind: 'store', what: 'Every movement is one balanced double-entry transaction in integer cents with an idempotency key.', why: 'A retried payout cannot post twice and escrow can never go negative; a 50-way concurrency test never overspends.', source: 'src/core/services/ledger.ts' } },
    ],
    walkthroughs: [
      {
        id: 'paid', title: '“Fix the gate and send a photo”', steps: [
          { node: 'mandate', say: 'The payer signs a mandate with a cap.' },
          { node: 'scoping', say: 'The scoping agent drafts milestones with checkable criteria.' },
          { node: 'guard12', say: 'The guard confirms the hire and the funding fit the mandate.' },
          { node: 'escrow', say: 'The money is captured into PayPal escrow.' },
          { node: 'worker', say: 'The worker uploads a photo of the finished job.' },
          { node: 'rules', say: 'Timestamp, GPS radius, duplicate hash and injection scan all pass.' },
          { node: 'verify', say: 'The verification agent judges the criteria rules cannot.' },
          { node: 'risk', say: 'The risk engine clears it after the challenge window.' },
          { node: 'guard3', say: 'The guard allows the payout.' },
          { node: 'payout', say: 'The treasury pays out and a signed receipt is issued.' },
          { node: 'ledger', say: 'The ledger records one balanced transaction.' },
        ],
      },
      {
        id: 'held', title: '“The same photo, on a second job”', steps: [
          { node: 'worker', say: 'A worker submits a photo already used on another job.' },
          { node: 'rules', say: 'The perceptual hash matches an earlier proof.' },
          { node: 'risk', say: 'The milestone is held for a person to review. No money moves.' },
        ],
      },
    ],
  },

  {
    slug: 'toolforge',
    title: 'Building an MCP server from a spec',
    caption: 'Drawn from the LangGraph graph in src/toolforge/graph.py. Failed checks loop back to the design stage.',
    main: [
      { id: 'read', label: 'Read spec', sub: 'deterministic parse', kind: 'rule', what: 'Parses the OpenAPI spec without a model.', why: 'The endpoint list from the parse is ground truth for every later check.', source: 'spec_loader.py' },
      { id: 'design', label: 'Design tools', sub: 'agent', kind: 'model', what: 'An agent picks the endpoints an assistant needs and writes the tools’ names and descriptions.', why: 'A 102-endpoint spec fits a 16,000-character prompt budget, so builds run on free-tier models.', source: 'designer.py' },
      { id: 'check', label: 'Check plan', sub: 'unknown endpoints go back', kind: 'rule', what: 'Rejects plans that use endpoints the spec does not have or miss required parameters.', source: 'graph.py (check_plan)' },
      { id: 'review', label: 'Human review', sub: 'approve, reject, revise', kind: 'human', what: 'The graph pauses with interrupt() until a person approves, rejects or revises the plan.', why: 'Unattended mode exists but needs an explicit flag that also allows write calls, so it is meant for sandbox APIs only.', source: 'graph.py (review)' },
      { id: 'generate', label: 'Generate server', sub: 'strings escaped', kind: 'rule', what: 'Writes the MCP server code.', why: 'Every string from the spec goes in through repr(), so a hostile spec cannot inject code.', source: 'codegen.py' },
      { id: 'validate', label: 'Validate', sub: 'separate process', kind: 'rule', what: 'Loads the generated server in a separate process to prove it starts.', source: 'validator.py, sandbox.py' },
      { id: 'test', label: 'Live test', sub: 'tester agent', kind: 'model', what: 'A tester agent chains real calls (list, take an id, fetch it) against the live API.', why: 'Pass or fail comes from the recorded responses, never from the model’s opinion. Design bugs go back to the designer, two rounds by default.', source: 'tester.py' },
      { id: 'audit', label: 'Audit and scorecard', kind: 'rule', what: 'Flags hardcoded secrets, invisible characters, prompt injection in descriptions, destructive tools, plain-HTTP URLs and unauthenticated writes, then writes the scorecard and call log.', source: 'auditor.py, scorecard.py' },
    ],
    side: [{ of: 'test', dir: 'out', node: { id: 'api', label: 'The real API', sub: 'e.g. PokeAPI, Petstore', kind: 'external', what: 'The REST API the server wraps, called for real during the live test.' } }],
    loops: [{ from: 'check', to: 'design', label: 'fix' }, { from: 'test', to: 'design', label: 'design bugs' }],
    walkthroughs: [
      {
        id: 'pokeapi', title: '“Build a server for PokeAPI”', steps: [
          { node: 'read', say: 'The spec is parsed; its endpoints become the ground truth.' },
          { node: 'design', say: 'The designer proposes 8 tools.' },
          { node: 'check', say: 'Every endpoint and parameter exists in the spec.' },
          { node: 'review', say: 'A person approves the plan.' },
          { node: 'generate', say: 'The server is generated with every spec string escaped.' },
          { node: 'validate', say: 'It loads cleanly in a separate process.' },
          { node: 'test', say: 'The tester chains live calls.' },
          { node: 'api', say: '8 of 8 live calls pass against PokeAPI.' },
          { node: 'test', say: 'The results are recorded.' },
          { node: 'audit', say: 'Security scores 97 out of 100.' },
        ],
      },
      {
        id: 'petstore', title: '“Build one for Swagger Petstore”', steps: [
          { node: 'validate', say: 'The first design validates.' },
          { node: 'test', say: 'Live calls expose design bugs.' },
          { node: 'design', say: 'The tester sends them back; the designer fixes them on the second round.' },
          { node: 'audit', say: 'The security audit runs on the final build.' },
        ],
      },
    ],
  },

  {
    slug: 'voicedesk',
    title: 'One turn of a bargaining call',
    caption: 'Drawn from backend/src: the call handler, speech services, negotiation engine and guard. The model only phrases what the engine decided.',
    main: [
      { id: 'mic', label: 'Caller’s audio', sub: 'WebSocket', kind: 'io', what: 'The browser microphone streams 16 kHz audio to the server, which detects when the caller stops.', source: 'backend/src/ws/callHandler.js, ws/call' },
      { id: 'stt', label: 'Speech to text', sub: 'Groq Whisper', kind: 'external', what: 'One request per utterance returns the transcript.', source: 'backend/src/services/stt' },
      { id: 'parse', label: 'Rule parser', sub: 'product, quantity, offer', kind: 'rule', what: 'Works out what the caller wants from the transcript.', why: 'A model is asked only when the rules cannot tell, which keeps replies fast and predictable.', source: 'backend/src/services/dialogue/DialogueManager.js' },
      { id: 'engine', label: 'Negotiation engine', sub: 'action and exact price', kind: 'rule', what: 'Answers each offer with one action and one price: quote, counter, hold, accept, final offer or walk away.', why: 'It never goes below the seller’s floor: 0 times in 1,000,000 simulated negotiations.', source: 'backend/src/services/negotiation/NegotiationEngine.js' },
      { id: 'reply', label: 'Reply model', sub: 'phrases it, streamed', kind: 'model', what: 'Turns the decision into one or two natural sentences. Quotes and greetings use no model at all.', source: 'backend/src/services/groq' },
      { id: 'guard', label: 'Sentence guard', sub: 'before speech', kind: 'rule', what: 'Checks each sentence for a wrong price, a promise or an off-limits topic, and swaps a failing one for a safe template.', source: 'backend/src/services/negotiation/guard.js' },
      { id: 'speech', label: 'Speech', sub: 'sentence by sentence', kind: 'external', what: 'Speaks the reply and stops when the caller starts talking.', why: 'If the hosted voice is late or fails, the caller’s own browser speaks the sentence.', source: 'frontend/src/voice.ts' },
    ],
    side: [
      { of: 'engine', dir: 'in', above: true, node: { id: 'catalog', label: 'Catalogue and floors', sub: 'set by the seller', kind: 'store', what: 'Prices, bulk tiers and the lowest price the seller accepts. Visitors can change a price in the middle of a call.', source: 'backend/src/demo/shops.js, models/Client.js' } },
      { of: 'parse', dir: 'out', node: { id: 'mongo', label: 'MongoDB', sub: 'customers, orders, calls', kind: 'store', what: 'Remembers returning callers and their open orders.', source: 'backend/src/models, services/customers.js' } },
    ],
    walkthroughs: [
      {
        id: 'haggle', title: '“Can you do it for less?”', steps: [
          { node: 'mic', say: 'The caller makes an offer.' },
          { node: 'stt', say: 'Whisper returns the words.' },
          { node: 'parse', say: 'Rules find the product, the quantity and the offer.' },
          { node: 'catalog', say: 'The seller’s price, bulk tiers and floor are loaded.' },
          { node: 'engine', say: 'The engine picks a counter-offer above the floor.' },
          { node: 'reply', say: 'The model phrases that price in a sentence.' },
          { node: 'guard', say: 'The guard confirms it names only the approved price.' },
          { node: 'speech', say: 'It is spoken, and stops if the caller interrupts.' },
        ],
      },
    ],
  },

  {
    slug: 'dociq',
    title: 'From a question to a cited answer',
    caption: 'Drawn from backend/src/services: ingestion, retrieval, query and risk.',
    main: [
      { id: 'upload', label: 'Upload', sub: 'PDF or DOCX', kind: 'io', what: 'Contracts, invoices or compliance documents are uploaded to a workspace.', source: 'routes/documents.js, services/ingestion/fileGuard.js' },
      { id: 'ingest', label: 'Parse, chunk, embed', kind: 'rule', what: 'Text is parsed, split into chunks and embedded.', why: 'With Redis it runs on a BullMQ queue; without it, it ingests inline, so the demo runs on a laptop.', source: 'services/ingestion, queues/ingestionQueue.js' },
      { id: 'search', label: 'Search', sub: 'BM25, vectors or both', kind: 'rule', what: 'Finds the passages for a question. BM25 keyword search is the default; vector search, hybrid and rank fusion are options.', source: 'services/retrieval (bm25.js, retriever.js)' },
      { id: 'answer', label: 'Answer with citations', sub: 'Gemini or Groq', kind: 'model', what: 'Writes the answer and cites the passage each part came from.', why: 'The evaluation also checks that it declines when the documents do not contain the answer: a confident wrong answer about a contract is worse than none.', source: 'services/query/answerer.js, services/llm' },
    ],
    side: [
      { of: 'ingest', dir: 'out', node: { id: 'chroma', label: 'Chroma', sub: 'vector store', kind: 'store', what: 'Embeddings for vector search.', why: 'Without Chroma it searches in memory.', source: 'services/retrieval/vectorStore.js' } },
      { of: 'ingest', dir: 'out', above: true, node: { id: 'risk', label: 'Risk scan', sub: 'clauses to recheck', kind: 'rule', what: 'Flags clauses worth a second look.', source: 'services/risk' } },
      { of: 'search', dir: 'out', node: { id: 'extractive', label: 'Extractive answer', sub: 'when no model key', kind: 'rule', what: 'Without a model key, it quotes the best passages instead of failing.', source: 'services/llm/extractive.js' } },
    ],
    walkthroughs: [
      {
        id: 'ask', title: '“When can either side end this contract?”', steps: [
          { node: 'upload', say: 'The contract is uploaded.' },
          { node: 'ingest', say: 'It is parsed, chunked and embedded.' },
          { node: 'chroma', say: 'The vectors are stored.' },
          { node: 'ingest', say: 'The document is ready to search.' },
          { node: 'search', say: 'Search finds the termination clause.' },
          { node: 'answer', say: 'The answer cites the passage it came from.' },
        ],
      },
      {
        id: 'nokey', title: 'The same question, with no model key', steps: [
          { node: 'search', say: 'Retrieval runs as before.' },
          { node: 'extractive', say: 'With no key set, the best passages are quoted instead of failing.' },
        ],
      },
    ],
  },

  {
    slug: 'routecore',
    title: 'Inside RouteCore',
    caption: 'Drawn from src/main/java/routecore. Plain Java, no runtime dependencies; every structure is hand-written.',
    main: [
      { id: 'cli', label: 'Command line', sub: 'bench, dijkstra, astar, nn, route, schedule', kind: 'io', what: 'One subcommand per algorithm.', source: 'Main.java' },
      { id: 'loader', label: 'JSON loader', sub: 'hand-written', kind: 'rule', what: 'Reads graphs, jobs and vehicles from JSON without a library.', source: 'io/Json.java, io/GraphLoader.java' },
      { id: 'graph', label: 'Graph', kind: 'store', what: 'Nodes and weighted edges for the road network.', source: 'graph/Graph.java' },
      { id: 'paths', label: 'Dijkstra and A*', sub: 'shortest paths', kind: 'rule', what: 'Shortest paths between two points.', why: 'A* expands up to 200 times fewer nodes than Dijkstra on the benchmark.', source: 'graph/Dijkstra.java, AStar.java' },
      { id: 'route', label: 'Route optimiser', sub: 'nearest neighbour, 2-opt', kind: 'rule', what: 'Builds a visiting order with a nearest-neighbour tour, then improves it with 2-opt.', source: 'routing/RouteOptimizer.java' },
      { id: 'schedule', label: 'Job scheduler', kind: 'rule', what: 'Assigns jobs to vehicles over time.', source: 'routing/JobScheduler.java' },
    ],
    side: [
      { of: 'paths', dir: 'in', node: { id: 'heap', label: 'Min-heap', sub: 'hand-written', kind: 'store', what: 'The priority queue behind Dijkstra, A* and the scheduler.', source: 'datastructures/MinHeap.java' } },
      { of: 'cli', dir: 'out', above: true, node: { id: 'kd', label: 'k-d tree', sub: 'nearest neighbour', kind: 'store', what: 'Answers nearest-point queries for the nn command.', why: 'At N = 100,000 it answers in 3.92 ms against 1,601.66 ms for brute force (408 times faster), and the benchmark checks the answers match first.', source: 'datastructures/KDTree.java, bench/BenchmarkRunner.java' } },
    ],
    walkthroughs: [
      {
        id: 'path', title: '“routecore astar city.json A B”', steps: [
          { node: 'cli', say: 'The astar subcommand starts.' },
          { node: 'loader', say: 'The city graph is read from JSON.' },
          { node: 'graph', say: 'Nodes and edges are built.' },
          { node: 'paths', say: 'A* searches towards B with a distance heuristic.' },
          { node: 'heap', say: 'The hand-written min-heap orders the frontier.' },
        ],
      },
      {
        id: 'nearest', title: '“routecore nn drivers.json x y”', steps: [
          { node: 'cli', say: 'The nn subcommand starts.' },
          { node: 'kd', say: 'The k-d tree finds the nearest points without scanning them all.' },
        ],
      },
    ],
  },

  {
    slug: 'cricxai',
    title: 'From ball-by-ball data to a recommendation',
    caption: 'Drawn from app/ml (features, registry, explain) and app/engine (recommend).',
    main: [
      { id: 'data', label: 'Cricsheet ODI data', sub: '1,362,629 deliveries', kind: 'io', what: 'Ball-by-ball data for one-day internationals.', why: 'Kept in Parquet: about 15 times smaller than the CSV and about 10 times faster to load.', source: 'app/ml/storage.py' },
      { id: 'features', label: 'Leakage-safe features', kind: 'rule', what: 'Only what is known before the ball is bowled; player history excludes the row’s own match.', why: 'Dedicated tests fail if leakage creeps back in.', source: 'scripts/build_features.py, app/ml/integrity.py' },
      { id: 'models', label: 'Three LightGBM models', sub: 'grouped by match', kind: 'model', what: 'Dismissal probability, dismissal type and expected runs.', why: 'Folds are grouped by match, so no game sits on both sides of a split.', source: 'scripts/train.py' },
      { id: 'calibrate', label: 'Calibration', sub: 'isotonic', kind: 'rule', what: 'Makes the dismissal probability mean what it says.', source: 'scripts/train.py' },
      { id: 'grid', label: 'Grid scoring', sub: 'phase-weighted', kind: 'rule', what: 'Scores every delivery the bowling side could bowl and ranks them.', source: 'app/engine (candidates.py, recommend.py)' },
      { id: 'api', label: 'API with reasons', sub: 'SHAP', kind: 'io', what: 'Returns the ranked recommendation with the reasons behind each number.', source: 'app/api, app/ml/explain.py' },
    ],
    side: [
      { of: 'models', dir: 'out', node: { id: 'registry', label: 'Model registry', sub: 'versioned, active pointer', kind: 'store', what: 'Each training run writes its metrics, an evaluation report and a SHAP background set; an active pointer selects the version the API serves.', source: 'app/ml/registry.py' } },
    ],
    walkthroughs: [
      {
        id: 'recommend', title: '“What do we bowl to this batter at the death?”', steps: [
          { node: 'grid', say: 'Every candidate delivery for this batter, bowler type and situation is generated.' },
          { node: 'registry', say: 'The active model version is loaded.' },
          { node: 'models', say: 'Each candidate gets a dismissal probability, likely dismissal type and expected runs.' },
          { node: 'calibrate', say: 'Dismissal probabilities are calibrated.' },
          { node: 'grid', say: 'Candidates are ranked with phase weights.' },
          { node: 'api', say: 'The ranking returns with SHAP reasons for each number.' },
        ],
      },
      {
        id: 'train', title: 'A training run', steps: [
          { node: 'data', say: '1.36 million deliveries load from Parquet.' },
          { node: 'features', say: 'Features use only what was known before each ball.' },
          { node: 'models', say: 'Three LightGBM models train with folds grouped by match.' },
          { node: 'registry', say: 'Metrics, a report and a SHAP background set are saved as a new version.' },
        ],
      },
    ],
  },

  {
    slug: 'sensei-ai',
    title: 'From the closing bell to a scored call',
    caption: 'Drawn from src/forecast, src/acc, scripts/evening.py, .github/workflows/sensei.yml and frontend/.',
    main: [
      { id: 'prices', label: 'Prices and features', sub: '58 NSE stocks', kind: 'io', what: 'Daily prices on a corrected trading calendar, checked against NSE bhavcopy files.', why: 'An independent audit found 19 sessions missing from the index series; the calendar fix went into the engine.', source: 'src/forecast/frame.py' },
      { id: 'models', label: 'Touch models', sub: 'LightGBM per horizon and level', kind: 'model', what: 'One model per horizon (1 day to 6 months) and level estimates the chance that price touches each target.', why: 'Trained on purged, embargoed time folds, so no label leaks across a fold boundary.', source: 'src/forecast, scripts/train_live.py' },
      { id: 'calib', label: 'Calibration', sub: 'isotonic, in-fold', kind: 'rule', what: 'Turns model scores into honest probabilities.', why: 'A probability is useful only if it matches how often the event happens.', source: 'src/forecast/calib.py' },
      { id: 'labels', label: 'Labels and ladder', sub: 'Strong Bearish to Strong Bullish', kind: 'rule', what: 'A relative label, a target ladder with probabilities, an ATR stop and plain-English SHAP reasons.', why: 'Labels compare each stock with the other 57 on the same day.', source: 'src/forecast/labels.py, signals.py' },
      { id: 'calls', label: 'Save and score', sub: 'every call, automatically', kind: 'store', what: 'Each evening’s calls are saved, and matured calls are scored into the track record.', why: 'A call that was not public before 09:15 IST on its first trading day is void: still shown, never counted.', source: 'src/forecast/calls.py, publication.py, scripts/evening.py' },
      { id: 'site', label: 'Forecast card and Scorecard', sub: 'Next.js', kind: 'io', what: 'The stock page shows the card; the Scorecard shows how past calls did.', source: 'frontend/src/app (stock, scorecard)' },
    ],
    side: [
      { of: 'models', dir: 'in', above: true, node: { id: 'prereg', label: 'Pre-registration', sub: 'sealed holdout', kind: 'rule', what: 'Every experiment rule is committed before it runs, and a six-month holdout is locked in code.', source: 'brain/PREREG, src/acc/holdout_guard.py' } },
      { of: 'calls', dir: 'in', node: { id: 'actions', label: 'GitHub Actions', sub: 'weekday evenings', kind: 'store', what: 'Several free evening runs are scheduled; the first to finish fetches, predicts, scores and publishes to a data branch; a Sunday job writes the weekly report.', source: '.github/workflows/sensei.yml' } },
    ],
    walkthroughs: [
      {
        id: 'evening', title: '“What does tonight’s call say?”', steps: [
          { node: 'actions', say: 'After the close, the evening job starts on GitHub Actions.' },
          { node: 'prices', say: 'Prices and features load for 58 stocks.' },
          { node: 'models', say: 'Each touch model scores every target on the ladder.' },
          { node: 'calib', say: 'Scores become calibrated probabilities.' },
          { node: 'labels', say: 'Each stock gets a label, targets, a stop and its reasons.' },
          { node: 'calls', say: 'The calls are saved; last week’s matured calls are scored.' },
          { node: 'site', say: 'The forecast card and the Scorecard update.' },
        ],
      },
    ],
  },

  {
    slug: 'ai-business-analytics',
    title: 'From a CSV to a written report',
    caption: 'Drawn from core/pipeline.py, llm/ and reporting/. The CLI, the API and Streamlit all call the same pipeline.',
    main: [
      { id: 'upload', label: 'Upload', sub: 'CSV, Excel or JSON', kind: 'io', what: 'A business dataset, from the command line, the API or Streamlit.', why: 'On the API, analyses run as background jobs the client polls, so an upload never blocks a request.', source: 'api/, app/, core/pipeline.py' },
      { id: 'clean', label: 'Clean and profile', kind: 'rule', what: 'Cleans the data and profiles each column.', source: 'core/preprocessing' },
      { id: 'eda', label: 'Exploratory analysis', kind: 'rule', what: 'Distributions, relationships and outliers.', source: 'core/eda' },
      { id: 'train', label: 'Train and compare', kind: 'model', what: 'Trains several models and compares them.', source: 'core/models' },
      { id: 'shap', label: 'SHAP explanations', kind: 'rule', what: 'Explains what drives the best model.', why: 'Cost is bounded by explaining a 100-row sample.', source: 'core/xai' },
      { id: 'summary', label: 'Written summary', sub: 'Gemini', kind: 'model', what: 'An LLM writes the findings up in plain language.', why: 'If the model is unavailable, a structured recap of the findings is used instead of failing the job.', source: 'llm/summarizer.py' },
      { id: 'report', label: 'HTML and PDF report', kind: 'io', what: 'The packaged report.', source: 'reporting/' },
    ],
    walkthroughs: [
      {
        id: 'report', title: '“Here is last year’s sales sheet”', steps: [
          { node: 'upload', say: 'The CSV is uploaded and a background job starts.' },
          { node: 'clean', say: 'It is cleaned and profiled.' },
          { node: 'eda', say: 'Exploratory analysis runs.' },
          { node: 'train', say: 'Models are trained and compared.' },
          { node: 'shap', say: 'SHAP explains the best one on a 100-row sample.' },
          { node: 'summary', say: 'Gemini writes the summary, or a structured recap if it is unavailable.' },
          { node: 'report', say: 'An HTML and PDF report is ready to download.' },
        ],
      },
    ],
  },

];
