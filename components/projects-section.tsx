import { ChevronRight } from "lucide-react"
import { PANEL, Section, StackLine, Window } from "@/components/section-heading"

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
    <details className={`group mt-6 ${PANEL}`}>
      <summary className="flex items-center gap-2 px-4 py-3 text-sm font-medium hover:bg-[#101a2e]/60">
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

function ProjectTitle({ n, title, links }: { n: string; title: string; links: Link[] }) {
  return (
    <div>
      <p className="label tabular-nums">{n}</p>
      <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight lg:text-4xl">{title}</h3>
      <Links links={links} />
    </div>
  )
}

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects" seed={23}>
      <div className="space-y-16 lg:space-y-24">
        {/* ---------------- DocIQ ---------------- */}
        <article className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-16">
          <div className="min-w-0">
            <ProjectTitle
              n="01"
              title="DocIQ: question answering over PDFs"
              links={[
                { label: "Live demo", url: "https://dociq-multimodal-rag.streamlit.app" },
                { label: "API docs", url: "https://dociq-api.onrender.com/docs" },
                { label: "Source", url: "https://github.com/NayanKarIITP/DocIQ-" },
              ]}
            />

            <div className="mt-5 max-w-[68ch] space-y-4 leading-relaxed">
              <p>
                You upload a PDF and ask questions about it. DocIQ reads the text, tables and figures (figures are
                captioned with Gemini Vision), indexes them in Qdrant and answers with citations to the exact pages,
                streaming the answer as it is generated.
              </p>
              <p>
                Search combines vector embeddings with BM25 keyword matching, merged with Reciprocal Rank Fusion. Vectors
                are good at meaning but miss exact strings like error codes or config keys; BM25 catches those. For
                questions the document can&apos;t answer, a LangGraph agent can also search the web or do arithmetic.
              </p>
              <p>
                I measured it on 40 questions over a 16-page test PDF. The hybrid search answered{" "}
                <strong className="font-semibold">97%</strong> correctly, against 94% for vector search alone, and
                declined all 4 questions that had no answer in the document.
              </p>
            </div>
            <StackLine items={["Python", "FastAPI", "LangGraph", "LangChain", "Qdrant", "BM25", "Gemini", "PyMuPDF", "Streamlit", "Docker"]} />

            <More label="Design notes">
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Five ways to query: hybrid RAG (default), LangChain RAG, the LangGraph agent, chain-of-thought, and structured output with a confidence score.</li>
                <li>Each browser session gets a private workspace. Uploads are filtered by it on every read and deleted after two hours.</li>
                <li>Thumbs up/down and corrections are saved as preference pairs for LoRA/DPO fine-tuning later. That training step hasn&apos;t been run yet.</li>
                <li>Limits: the test set is small (35 chunks) and the same model family both answers and grades.</li>
              </ul>
            </More>
          </div>

          <div className="min-w-0 lg:pt-10">
            <Window className="lg:sticky lg:top-20" title="Evaluation · 40 questions" bodyClassName="space-y-4 p-4 sm:p-5">
              <Table
                head={["Search setup", "MRR", "Correct", "Declined*", "Median time"]}
                rows={[
                  ["Vectors only", "0.92", "94%", "4 / 4", "1.4 s"],
                  ["Vectors + BM25 (default)", "0.95", "97%", "4 / 4", "1.7 s"],
                  ["Vectors + BM25 + reranker", "0.97", "97%", "4 / 4", "2.1 s"],
                ]}
                highlight={1}
              />
              <p className="text-xs text-muted-foreground">* Questions with no answer in the document that it declined to answer.</p>
              <p className="text-[0.95rem] leading-relaxed">
                The reranker ranks pages a little better but didn&apos;t change a single answer and adds about 0.4 s per
                question, so it&apos;s off by default. The one question every setup got wrong was a reasoning miss: the
                right page was found, but the model didn&apos;t infer the answer from it.
              </p>
            </Window>
          </div>
        </article>

        {/* ---------------- Feature flags ---------------- */}
        <article className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:gap-16">
          <div className="min-w-0">
            <ProjectTitle
              n="02"
              title="Feature Flag Service"
              links={[{ label: "Source", url: "https://github.com/NayanKarIITP/feature-flag-service" }]}
            />

            <div className="mt-5 max-w-[68ch] space-y-4 leading-relaxed">
              <p>
                A self-hosted feature flag service, similar in idea to LaunchDarkly. Teams can turn a feature on for
                specific users, for users matching rules (city, plan and so on) or for a percentage of users, without
                redeploying. Percentage rollouts are sticky: raising one from 10% to 20% keeps everyone who already had
                it.
              </p>
              <p>
                Three FastAPI instances run behind nginx. A change is saved in PostgreSQL, broadcast through Redis
                Pub/Sub and pushed to apps over server-sent events, reaching all of them in about{" "}
                <strong className="font-semibold">40 ms</strong>. The Python SDK evaluates flags locally, so apps keep
                working even if every server is down.
              </p>
              <p>
                I load-tested it with k6 (up to <strong className="font-semibold">555 requests/s</strong>, no errors)
                and then broke the running system on purpose to see what failed. Bugs it turned up, all fixed:
              </p>
              <ol className="list-decimal space-y-1.5 pl-5">
                <li>When an instance died, requests stalled for 60 seconds because nginx kept routing to its old IP. Fixed with runtime DNS resolution.</li>
                <li>With Redis down, every request took 8–12 s waiting on it. Fixed with 0.5 s timeouts and a circuit breaker that falls back to PostgreSQL.</li>
                <li>After Redis restarted, apps saw stale flags from an old snapshot. Fixed by clearing the cache on reconnect.</li>
              </ol>
            </div>
            <StackLine items={["Python", "FastAPI", "PostgreSQL", "Redis", "nginx", "Docker Compose", "Prometheus", "k6", "GitHub Actions"]} />

            <More label="Admin dashboard and playground">
              <div className="grid gap-3 sm:grid-cols-2">
                <figure>
                  <img src="/projects/ff-admin-ui.png" alt="Admin dashboard with flag switches and a rollout editor" className="border border-border" loading="lazy" />
                  <figcaption className="mt-1 text-xs text-muted-foreground">Admin dashboard</figcaption>
                </figure>
                <figure>
                  <img src="/projects/ff-playground.png" alt="Playground showing every flag's value for one user and the rule that matched" className="border border-border" loading="lazy" />
                  <figcaption className="mt-1 text-xs text-muted-foreground">Playground: what does this user get, and why</figcaption>
                </figure>
              </div>
              <p>
                Also: an audit log written in the same transaction as each change, rate limiting per SDK key, hashed API
                keys, Prometheus metrics, and 48 tests plus an end-to-end CI run on the full stack.
              </p>
            </More>
          </div>

          <div className="min-w-0 space-y-6 lg:order-first lg:pt-10">
            <Window title="Demo store" bodyClassName="p-2 sm:p-3">
              <figure>
                <img
                  src="/projects/ff-storefront.png"
                  alt="Demo coffee shop whose banner, checkout and payment button are controlled by feature flags, with a panel explaining each flag's value"
                  className="w-full border border-border"
                  loading="lazy"
                />
                <figcaption className="px-1 pt-2 text-sm text-muted-foreground">
                  Each highlighted part is behind a flag; the panel on the right shows which rule decided it.
                </figcaption>
              </figure>
            </Window>
            <Window title="Test results" bodyClassName="p-4 sm:p-5">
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
            </Window>
          </div>
        </article>

        {/* ---------------- Others ---------------- */}
        <div>
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="label">Smaller projects</h3>
            <a href="https://github.com/NayanKarIITP" target="_blank" rel="noopener noreferrer" className="link text-sm">
              More on GitHub
            </a>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {otherProjects.map((p) => (
              <li key={p.title} className={`flex flex-col p-5 ${PANEL}`}>
                <p className="font-serif text-xl font-medium">{p.title}</p>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{p.text}</p>
                <div className="mt-4 border-t border-border pt-3">
                  <Links links={p.links} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
