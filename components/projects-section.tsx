import { ChevronRight } from "lucide-react"
import { Section, StackLine } from "@/components/section-heading"

type Link = { label: string; url: string }

function Links({ links }: { links: Link[] }) {
  return (
    <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">
          {l.label}
        </a>
      ))}
    </p>
  )
}

function More({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group mt-5 rounded-lg border border-border bg-card">
      <summary className="flex items-center gap-2 px-4 py-3 text-sm font-medium">
        <ChevronRight className="chevron h-4 w-4 text-muted-foreground transition-transform" />
        {label}
      </summary>
      <div className="space-y-4 border-t border-border px-4 py-4 text-[0.95rem] leading-relaxed">{children}</div>
    </details>
  )
}

function Table({ head, rows, highlight }: { head: string[]; rows: string[][]; highlight?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[28rem] border-collapse text-left text-sm tabular-nums">
        <thead>
          <tr className="border-b border-foreground/70">
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b border-border ${i === highlight ? "bg-primary/[0.06]" : ""}`}>
              {r.map((c, j) => (
                <td key={j} className={`py-2 pr-4 ${j === 0 ? "" : "text-muted-foreground"} ${i === highlight && j > 0 ? "!text-foreground" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const otherProjects = [
  {
    title: "AI Career Copilot",
    text: "Reviews resumes and gives feedback during mock interviews using computer vision (OpenCV, MediaPipe) and the Gemini API.",
    links: [
      { label: "Live", url: "https://carrier-copilot.vercel.app/" },
      { label: "Source", url: "https://github.com/NayanKarIITP/CarrierCopilot" },
    ],
  },
  {
    title: "Financial Sentiment Stock Predictor",
    text: "Predicts stock movement from FinBERT news sentiment and technical indicators with XGBoost; SHAP for explanations, MLflow for tracking.",
    links: [{ label: "Source", url: "https://github.com/NayanKarIITP/financial-sentiment-predictor" }],
  },
  {
    title: "TechTribe",
    text: "A social platform where developers connect, find collaborators and chat in real time. React, Node.js, MongoDB, WebSockets.",
    links: [
      { label: "Live", url: "https://techtribe-delta.vercel.app/" },
      { label: "Source", url: "https://github.com/NayanKarIITP/devTinder" },
    ],
  },
]

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects">
      <div className="space-y-14">
        {/* ---------------- DocIQ ---------------- */}
        <article>
          <h3 className="text-lg font-semibold">DocIQ: question answering over PDFs</h3>
          <Links
            links={[
              { label: "Live demo", url: "https://dociq-multimodal-rag.streamlit.app" },
              { label: "API docs", url: "https://dociq-api.onrender.com/docs" },
              { label: "Source", url: "https://github.com/NayanKarIITP/DocIQ-" },
            ]}
          />

          <div className="mt-4 space-y-4 leading-relaxed">
            <p>
              You upload a PDF and ask questions about it. DocIQ reads the text, tables and figures (figures are captioned
              with Gemini Vision), indexes them in Qdrant and answers with citations to the exact pages, streaming the
              answer as it is generated.
            </p>
            <p>
              Search combines vector embeddings with BM25 keyword matching, merged with Reciprocal Rank Fusion. Vectors
              are good at meaning but miss exact strings like error codes or config keys; BM25 catches those. For
              questions the document can&apos;t answer, a LangGraph agent can also search the web or do arithmetic.
            </p>
            <p>
              I measured it on 40 questions over a 16-page test PDF. The hybrid search answered{" "}
              <strong className="font-semibold">97%</strong> correctly, against 94% for vector search alone, and declined
              all 4 questions that had no answer in the document.
            </p>
          </div>

          <More label="Evaluation results and design notes">
            <Table
              head={["Search setup", "MRR", "Correct", "Declined when unanswerable", "Median time"]}
              rows={[
                ["Vectors only", "0.92", "94%", "4 / 4", "1.4 s"],
                ["Vectors + BM25 (default)", "0.95", "97%", "4 / 4", "1.7 s"],
                ["Vectors + BM25 + reranker", "0.97", "97%", "4 / 4", "2.1 s"],
              ]}
              highlight={1}
            />
            <p>
              The reranker ranks pages a little better but didn&apos;t change a single answer and adds about 0.4 s per
              question, so it&apos;s off by default. The one question every setup got wrong was a reasoning miss: the
              right page was found, but the model didn&apos;t infer the answer from it.
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Five ways to query: hybrid RAG (default), LangChain RAG, the LangGraph agent, chain-of-thought, and structured output with a confidence score.</li>
              <li>Each browser session gets a private workspace. Uploads are filtered by it on every read and deleted after two hours.</li>
              <li>Thumbs up/down and corrections are saved as preference pairs for LoRA/DPO fine-tuning later. That training step hasn&apos;t been run yet.</li>
              <li>Limits: the test set is small (35 chunks) and the same model family both answers and grades.</li>
            </ul>
          </More>
          <StackLine items={["Python", "FastAPI", "LangGraph", "LangChain", "Qdrant", "BM25", "Gemini", "PyMuPDF", "Streamlit", "Docker"]} />
        </article>

        {/* ---------------- Feature flags ---------------- */}
        <article>
          <h3 className="text-lg font-semibold">Feature Flag Service</h3>
          <Links links={[{ label: "Source", url: "https://github.com/NayanKarIITP/feature-flag-service" }]} />

          <figure className="mt-5">
            <img
              src="/projects/ff-storefront.png"
              alt="Demo coffee shop whose banner, checkout and payment button are controlled by feature flags, with a panel explaining each flag's value"
              className="w-full rounded-lg border border-border"
              loading="lazy"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              The demo store. Each highlighted part is behind a flag; the panel on the right shows which rule decided it.
            </figcaption>
          </figure>

          <div className="mt-5 space-y-4 leading-relaxed">
            <p>
              A self-hosted feature flag service, similar in idea to LaunchDarkly. Teams can turn a feature on for
              specific users, for users matching rules (city, plan and so on) or for a percentage of users, without
              redeploying. Percentage rollouts are sticky: raising one from 10% to 20% keeps everyone who already had it.
            </p>
            <p>
              Three FastAPI instances run behind nginx. A change is saved in PostgreSQL, broadcast through Redis Pub/Sub
              and pushed to apps over server-sent events, reaching all of them in about{" "}
              <strong className="font-semibold">40 ms</strong>. The Python SDK evaluates flags locally, so apps keep
              working even if every server is down.
            </p>
            <p>
              I load-tested it with k6 (up to <strong className="font-semibold">555 requests/s</strong>, no errors) and
              then broke the running system on purpose to see what failed.
            </p>
          </div>

          <More label="Test results and the bugs I found">
            <Table
              head={["Test", "Result"]}
              rows={[
                ["Flag change reaching every app (3 instances)", "~40 ms median, 48.7 ms max"],
                ["k6 load test, ramping to 50 users", "390–555 req/s over 4 runs, 0 errors"],
                ["One API instance killed", "320 of 320 requests succeeded"],
                ["Redis stopped", "All requests served from PostgreSQL"],
                ["All API instances stopped", "SDK keeps answering; resyncs 1 s after recovery"],
              ]}
            />
            <p className="font-medium">Bugs found by breaking it, all fixed:</p>
            <ol className="list-decimal space-y-1.5 pl-5">
              <li>When an instance died, requests stalled for 60 seconds because nginx kept routing to its old IP. Fixed with runtime DNS resolution.</li>
              <li>With Redis down, every request took 8–12 s waiting on it. Fixed with 0.5 s timeouts and a circuit breaker that falls back to PostgreSQL.</li>
              <li>After Redis restarted, apps saw stale flags from an old snapshot. Fixed by clearing the cache on reconnect.</li>
            </ol>
            <div className="grid gap-3 sm:grid-cols-2">
              <figure>
                <img src="/projects/ff-admin-ui.png" alt="Admin dashboard with flag switches and a rollout editor" className="rounded-md border border-border" loading="lazy" />
                <figcaption className="mt-1 text-xs text-muted-foreground">Admin dashboard</figcaption>
              </figure>
              <figure>
                <img src="/projects/ff-playground.png" alt="Playground showing every flag's value for one user and the rule that matched" className="rounded-md border border-border" loading="lazy" />
                <figcaption className="mt-1 text-xs text-muted-foreground">Playground: what does this user get, and why</figcaption>
              </figure>
            </div>
            <p>
              Also: an audit log written in the same transaction as each change, rate limiting per SDK key, hashed API
              keys, Prometheus metrics, and 48 tests plus an end-to-end CI run on the full stack.
            </p>
          </More>
          <StackLine items={["Python", "FastAPI", "PostgreSQL", "Redis", "nginx", "Docker Compose", "Prometheus", "k6", "GitHub Actions"]} />
        </article>

        {/* ---------------- Others ---------------- */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Smaller projects</h3>
          <ul className="divide-y divide-border border-y border-border">
            {otherProjects.map((p) => (
              <li key={p.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                <div className="sm:w-56 sm:flex-shrink-0">
                  <p className="font-medium">{p.title}</p>
                  <Links links={p.links} />
                </div>
                <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            More on <a href="https://github.com/NayanKarIITP" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>.
          </p>
        </div>
      </div>
    </Section>
  )
}
