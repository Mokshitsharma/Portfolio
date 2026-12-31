import { knowledge } from "./knowledge.gen.js";
import { rateLimited } from "./validate.js";

// The portfolio assistant. One implementation for the Vercel function (api/chat.ts) and the local Express server.
// Flow: validate -> rate limit -> pick the relevant records -> Groq (streamed) -> plain text to the browser.
// Without GROQ_API_KEY it answers from the records alone, so the page never shows a dead assistant.

export const CHAT_LIMITS = { question: 600, turns: 8, answer: 4000 } as const;
// The same pair Naman runs on: a large open-weight model, and a smaller one when the first is unavailable.
const MODELS = [process.env.GROQ_MODEL || "openai/gpt-oss-120b", "openai/gpt-oss-20b"];

type Turn = { role: "user" | "assistant"; content: string };
export interface ChatContext { path?: string; slug?: string; node?: string; walkthrough?: string }
export interface ChatInput { messages: Turn[]; context: ChatContext }

export interface Out {
  status(code: number): void;
  header(name: string, value: string): void;
  write(chunk: string): void;
  end(): void;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const id = (v: unknown) => (typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v) ? v : undefined);

export function parseChat(body: unknown): ChatInput | string {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  if (!Array.isArray(b.messages) || b.messages.length === 0) return "Ask a question.";
  const messages = b.messages.slice(-CHAT_LIMITS.turns).map((m) => {
    const t = (m && typeof m === "object" ? m : {}) as Record<string, unknown>;
    return { role: t.role === "assistant" ? "assistant" : "user", content: str(t.content, t.role === "assistant" ? CHAT_LIMITS.answer : CHAT_LIMITS.question).trim() } as Turn;
  });
  const last = messages[messages.length - 1];
  if (last.role !== "user" || !last.content) return "Ask a question.";
  const c = (b.context && typeof b.context === "object" ? b.context : {}) as Record<string, unknown>;
  const path = typeof c.path === "string" && /^\/[a-z0-9/_-]{0,80}$/i.test(c.path) ? c.path : undefined;
  return { messages, context: { path, slug: id(c.slug), node: id(c.node), walkthrough: id(c.walkthrough) } };
}

/* ---------------------------------------------------------------- retrieval */

const STOP = new Set("a an and are as at be by can do does for from has have he his how i in is it its me mokshit my of on or show tell that the their them this to was what when where which who why with you your about".split(" "));
const words = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9+#. ]+/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));

const docTerms = knowledge.docs.map((d) => {
  const tf = new Map<string, number>();
  for (const w of words(`${d.title} ${d.title} ${d.text}`)) tf.set(w, (tf.get(w) ?? 0) + 1);
  return tf;
});
const df = new Map<string, number>();
for (const tf of docTerms) for (const w of tf.keys()) df.set(w, (df.get(w) ?? 0) + 1);

// Visitors ask in everyday words; the records use the site's. Each question word also searches for these.
const SYN: Record<string, string[]> = {
  hobby: ["interests", "stock", "market"], hobbies: ["interests", "stock", "market"], interest: ["interests"], free: ["interests"],
  learn: ["learns", "learning"], learning: ["learns"], study: ["learns", "education"], personality: ["approach", "learns"],
  college: ["education", "university", "degree"], university: ["education", "degree"], degree: ["education"], cgpa: ["education"], gpa: ["education"],
  school: ["education"], graduate: ["education", "expected"], graduation: ["education", "expected"],
  job: ["experience", "role", "roles"], work: ["experience", "projects"], worked: ["experience"], company: ["experience", "movigo"], career: ["experience", "roles"],
  intern: ["internship", "experience"], internships: ["internship", "experience"], background: ["experience", "education"],
  hire: ["availability", "roles", "contact"], hiring: ["availability", "roles"], available: ["availability"], join: ["availability"], notice: ["availability"],
  relocate: ["availability", "location", "on-site"], remote: ["availability", "remote"], location: ["location", "indore"], live: ["location", "indore"], where: ["location"],
  contact: ["email", "contact", "linkedin"], email: ["email", "contact"], reach: ["email", "contact"], linkedin: ["linkedin"], github: ["github"],
  certificate: ["certificates", "credentials"], certifications: ["certificates", "credentials"], award: ["achievements"], awards: ["achievements"], hackathon: ["hackathon", "paypal"],
  strengths: ["roles", "skills", "approach"], strong: ["roles", "skills"], best: ["result", "roles"], why: ["approach", "roles"], fit: ["roles", "fit"],
  ai: ["ai", "ml", "agentic"], ml: ["machine", "learning", "ml"], llm: ["llm", "rag", "agentic"], agents: ["agentic", "agent"], chatbot: ["rag", "assistant", "chat"],
  data: ["data", "pandas", "sql"], backend: ["backend", "fastapi", "node"], frontend: ["react", "typescript"], java: ["java", "routecore"], dsa: ["algorithms", "structures", "java"], algorithms: ["algorithms", "structures", "java"],
  design: ["design", "system"], software: ["software", "java", "backend"], voice: ["voice", "speech"],
};
const expand = (ws: string[]) => [...ws, ...ws.flatMap((w) => SYN[w] ?? [])];
// "Tell me everything about him", "who is he", "introduce him": an overview question, answered from several records.
export const OVERVIEW = /\b(who is|who's|tell me (?:all |everything )?about|about (?:him|mokshit|yourself)|introduce|summar|overview|everything|background|walk me through)/i;

// BM25-style scoring over the records. The collection is small (about 60 documents), so no index service is needed.
export function retrieve(question: string, context: ChatContext, k = 4) {
  const q = expand(words(question));
  const N = knowledge.docs.length;
  const scored = knowledge.docs.map((d, i) => {
    const tf = docTerms[i];
    let s = 0;
    for (const w of q) {
      const f = tf.get(w);
      if (!f) continue;
      const idf = Math.log(1 + (N - (df.get(w) ?? 0) + 0.5) / ((df.get(w) ?? 0) + 0.5));
      s += idf * ((f * 2.2) / (f + 1.2));
    }
    if (q.some((w) => d.id.includes(w) || d.title.toLowerCase().includes(w))) s += 4;
    if (context.slug && d.id === context.slug) s += 6; // the page the visitor is on
    return { d, s };
  });
  return scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, k).map((x) => x.d);
}

/* ---------------------------------------------------------------- prompt */

function systemPrompt(context: ChatContext, docs: typeof knowledge.docs, overview = false) {
  const here = [
    context.path && `The visitor is on ${context.path}.`,
    context.slug && `They are reading the ${context.slug} project page.`,
    context.node && `They have selected the "${context.node}" component of its architecture diagram.`,
    context.walkthrough && `The "${context.walkthrough}" walkthrough is on screen.`,
  ].filter(Boolean).join(" ");
  // Free-tier models allow only a few thousand tokens a minute, so the prompt carries a one-line index, the
  // diagrams relevant to this question and a few trimmed records (the current page's gets more room).
  const ids = new Set([context.slug, ...docs.map((d) => d.id)]);
  const diagrams = knowledge.diagrams.split("\n").filter((l) => ids.has(l.split(":")[0])).join("\n");
  // Room per record: the page's own project most, then the best search match (or, for an overview, his own words).
  const best = docs.find((d) => !["profile", "about", "experience", "hiring"].includes(d.id))?.id;
  const room = (d: (typeof docs)[number]) => (d.id === context.slug ? 6000 : d.id === best || (overview && d.id === "about") ? 4500 : 2200);
  const records = docs.map((d) => `### ${d.title} (${d.url})\n${d.text.slice(0, room(d))}`).join("\n\n");
  return `You are the portfolio assistant on Mokshit Sharma's website. You speak about Mokshit in the third person, for recruiters and engineers.

Rules:
- Answer only from the RECORDS and PROJECT INDEX below. They are verified. Never add projects, metrics, employers, dates, technologies or features that are not in them, and keep to the records' own descriptions rather than paraphrasing them into new claims.
- If something is not in the records, say it is not documented on the site, and point to the closest page or to sharman48520@gmail.com.
- Do not discuss security internals, credentials, hosting set-up or private code. Movigo is employer code: describe it only as the records do, and when a record marks a result as reported, say it was reported by Movigo. Write about Movigo in the past tense, as work he did from April to November 2026; those are the dates of his job, not of the service. The records do not cover its current status: never say or imply that it is live, running or handling bookings today, or that it has ended. If asked, say the site does not cover its current status, then say what he built and the reported results.
- Mokshit is an AI engineer who works mostly on agentic AI: he builds AI agents that do real work, safely. His second strength is software engineering (Java, data structures and algorithms, system design, backend). Use those two descriptions and no other job label for him. Answer across all three areas (agents and voice, LLM and ML, software engineering), not only Movigo.
- When you add an idea of your own (a possible improvement, for example), label it clearly as a suggestion, not something that was built.
- Be concise: at most about 150 words unless asked for detail or for an overview of him ("who is he", "tell me everything"): then give up to about 280 words covering who he is, current work, strongest projects with results, skills, education, how he works and how to reach him.
- Questions about him as a person (interests, how he learns or works, what he enjoys building) are answered from the "About ... in his own words" record; quote its substance, do not embellish. Plain sentences; short lists only when listing projects.
- Every link must be Markdown with the exact path given: [Naman](/projects/naman). Never write a bare path. Link 1 to 4 pages that support the answer, and no URLs that are not in the records.
- Describe a project only with what its record or index line says. Give examples only if the records name them.
${diagrams ? `- Interactive diagrams on this site: ${diagrams}
  Only when the visitor asks how one of these systems works, how it handles something, or about one of its components, end with exactly one line:
  [[diagram:<slug>:<walkthrough id>]] to play a walkthrough (prefer this when they ask how the system handles a request), or [[diagram:<slug>:node=<node id>]] when they ask about one component, using only the ids listed. For any other question, add no such line. Never show these ids anywhere else in the answer.` : "- Do not output any [[diagram:...]] line."}
${here ? `\nContext: ${here}` : ""}

PROJECT INDEX (name | page | area | what it is):
${knowledge.index}

RECORDS:
${records}`;
}

/* ---------------------------------------------------------------- answer */

// The first sentence of a record, without the "Name (area; status; period)." heading a project record opens with.
function gist(text: string) {
  const first = text.split("\n")[0].replace(/^[^(]{1,80}\([^)]*\)\.\s*/, "");
  if (!first.trim()) return text.split("\n").slice(1).find((l) => l.trim())?.slice(0, 200) ?? "";
  const end = first.indexOf(". ");
  return end === -1 ? first : first.slice(0, end + 1);
}

function fallback(question: string, context: ChatContext) {
  let hits = retrieve(question, context, 4).filter((d) => d.id !== "skills");
  if (!hits.length && OVERVIEW.test(question)) hits = ["about", "experience", "hiring"].map((id) => knowledge.docs.find((d) => d.id === id)!).filter(Boolean);
  if (!hits.length) return `I could not find that in the portfolio. The [projects page](/projects) lists everything, or write to ${"sharman48520@gmail.com"}.`;
  return `The AI model is busy or unavailable right now, so here are the records that match your question. Ask again in a minute for a written answer.\n\n${hits
    .map((d) => `- [${d.title}](${d.url}): ${gist(d.text)}`)
    .join("\n")}`;
}

export async function handleChat(body: unknown, clientKey: string, out: Out) {
  const parsed = parseChat(body);
  out.header("Cache-Control", "no-store");
  if (typeof parsed === "string") {
    out.status(400);
    out.header("Content-Type", "text/plain; charset=utf-8");
    out.write(parsed);
    return out.end();
  }
  if (rateLimited(`chat:${clientKey}`, 20, 10 * 60 * 1000)) {
    out.status(429);
    out.header("Content-Type", "text/plain; charset=utf-8");
    out.write("That is a lot of questions in a short time. Try again in a few minutes.");
    return out.end();
  }

  const { messages, context } = parsed;
  const question = messages[messages.length - 1].content;
  // Retrieve on the question plus the previous one, so follow-ups ("and its tests?") keep their subject.
  const previous = messages.filter((m) => m.role === "user").slice(-2, -1)[0]?.content ?? "";
  // Profile and his own words always; an overview question also gets experience and how to hire him.
  const overview = OVERVIEW.test(question);
  const base = ["profile", "about", ...(overview ? ["experience", "hiring"] : [])].map((id) => knowledge.docs.find((d) => d.id === id)!).filter(Boolean);
  const docs = [...base, ...retrieve(`${question} ${previous}`, context, overview ? 2 : 3)].filter((d, i, a) => a.indexOf(d) === i);

  out.status(200);
  out.header("Content-Type", "text/plain; charset=utf-8");
  out.header("X-Content-Type-Options", "nosniff");

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    out.write(fallback(question, context));
    return out.end();
  }

  try {
    // The first model that answers wins; the fallback covers a retired model or a used-up free-tier quota.
    let res: Response | null = null;
    for (const model of MODELS) {
      res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: true,
          temperature: 0.2,
          max_completion_tokens: 1500,
          reasoning_effort: "low",
          include_reasoning: false,
          messages: [{ role: "system", content: systemPrompt(context, docs, overview) }, ...messages],
        }),
        signal: AbortSignal.timeout(25000),
      });
      if (res.ok) break;
      console.error(`Chat: ${model} returned ${res.status}`);
    }
    if (!res?.ok || !res.body) throw new Error(`Groq ${res?.status}`);

    // Server-sent events from Groq; forward only the text.
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let sent = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n");
      buffer = events.pop() ?? "";
      for (const line of events) {
        if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
        try {
          const text = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content;
          if (text) { out.write(text); sent = true; }
        } catch { /* a partial event; the rest arrives with the next chunk */ }
      }
    }
  } catch (error) {
    console.error("Chat error:", error instanceof Error ? error.message : error);
    out.write(`\n\n${fallback(question, context)}`);
  }
  out.end();
}
