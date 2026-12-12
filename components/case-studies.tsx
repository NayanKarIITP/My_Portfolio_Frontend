"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Check, Github, Bug, Wrench, Info, PlayCircle, BookOpen } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

type Link = { label: string; url: string; icon: "github" | "demo" | "docs" }
type Metric = { value: string; label: string }
type Layer = { label: string; boxes: string[]; highlight?: boolean }
type Table = { caption: string; head: string[]; rows: string[][]; highlightRow?: number; note?: string }
type Note = { kind: "bug" | "decision" | "limit"; title: string; text: string }

type CaseStudy = {
  id: string
  index: string
  title: string
  tagline: string
  problem: string
  links: Link[]
  stack: string[]
  metrics: Metric[]
  features: { title: string; text: string }[]
  screenshots?: { src: string; alt: string; caption: string }[]
  architecture: { layers: Layer[]; flowTitle?: string; flow?: string[] }
  results: Table
  notes: Note[]
}

const studies: CaseStudy[] = [
  {
    id: "dociq",
    index: "A",
    title: "DocIQ — Multimodal Agentic RAG",
    tagline: "Ask questions over your PDFs: text, tables and figures, with page-level citations and streamed answers.",
    problem:
      "Most RAG demos only read plain text and are never measured. DocIQ parses tables and figures too, fuses semantic and keyword search, and comes with a reproducible eval harness, so every design choice (hybrid search, reranking) is backed by numbers.",
    links: [
      { label: "Live demo", url: "https://dociq-multimodal-rag.streamlit.app", icon: "demo" },
      { label: "API docs", url: "https://dociq-api.onrender.com/docs", icon: "docs" },
      { label: "GitHub", url: "https://github.com/NayanKarIITP/DocIQ-", icon: "github" },
    ],
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "Qdrant", "BM25", "Gemini", "PyMuPDF", "Streamlit", "Docker", "SSE"],
    metrics: [
      { value: "0.97", label: "answers judged correct (hybrid)" },
      { value: "0.92 → 0.95", label: "MRR: dense only → hybrid" },
      { value: "4 / 4", label: "unanswerable questions correctly declined" },
      { value: "1.7 s", label: "p50 latency, retrieval + generation" },
    ],
    features: [
      {
        title: "Multimodal ingestion",
        text: "PyMuPDF extracts text and native vector tables; figures get Gemini Vision captions so images are searchable too.",
      },
      {
        title: "Hybrid retrieval with RRF",
        text: "Gemini embeddings in Qdrant (HNSW, cosine) plus a BM25 keyword index, fused with Reciprocal Rank Fusion. HyDE query expansion and optional LLM reranking.",
      },
      {
        title: "LangGraph ReAct agent",
        text: "Picks between document search, live DuckDuckGo web search and a calculator. One of five query modes: hybrid RAG, LangChain RAG, agent, chain-of-thought and structured output with a confidence score.",
      },
      {
        title: "Streaming & citations",
        text: "Async FastAPI with SSE token streaming; every answer cites its pages, with a page inspector and adaptive Mermaid flowcharts for conceptual questions.",
      },
      {
        title: "Private, self-cleaning workspaces",
        text: "Each browser session gets its own workspace ID. Every read is filtered by it, so visitors never see each other's documents; uploads expire after 2 hours and are purged from Qdrant.",
      },
      {
        title: "Feedback → preference pairs",
        text: "Thumbs up/down and corrections are stored as (question, chosen, rejected) pairs, ready for a future LoRA/DPO fine-tuning run.",
      },
    ],
    architecture: {
      layers: [
        { label: "Ingest", boxes: ["PDF upload", "PyMuPDF · text + tables", "Gemini Vision · figure captions"] },
        { label: "Index", boxes: ["gemini-embedding-001 · 768-d", "Qdrant Cloud · HNSW", "BM25 inverted index"] },
        {
          label: "Retrieve",
          boxes: ["HyDE expansion", "Dense top-k + BM25 top-k", "Reciprocal Rank Fusion", "Rerank (optional)"],
          highlight: true,
        },
        { label: "Orchestrate", boxes: ["Custom RAG · SSE", "LangChain LCEL", "LangGraph agent", "CoT", "Structured output"] },
        { label: "Generate", boxes: ["Gemini streaming", "Page citations", "Mermaid diagrams"] },
        { label: "Learn", boxes: ["👍/👎 → SQLite pairs", "Offline eval harness", "W&B logging"] },
      ],
    },
    results: {
      caption: "Offline eval: 40 questions on a 16-page test PDF (facts, exact IDs, table lookups, multi-part, unanswerable)",
      head: ["Config", "hit@4", "MRR", "Correct", "Abstain", "p50", "p95"],
      rows: [
        ["Dense only", "1.00", "0.92", "0.94", "1.00", "1.4 s", "4.0 s"],
        ["Hybrid (dense + BM25, RRF) · default", "1.00", "0.95", "0.97", "1.00", "1.7 s", "4.7 s"],
        ["Hybrid + Gemini rerank", "1.00", "0.97", "0.97", "1.00", "2.1 s", "5.2 s"],
      ],
      highlightRow: 1,
      note: "Hybrid search fixed a question where dense search ranked the answer page 4th and the model missed it.",
    },
    notes: [
      {
        kind: "decision",
        title: "Reranking stays off by default",
        text: "It lifts MRR from 0.95 to 0.97 but didn't improve a single answer and adds ~0.4 s per query. The eval decided.",
      },
      {
        kind: "decision",
        title: "Runs inside 512 MB of RAM",
        text: "The API is built for memory-safe operation under a 512 MB limit: images are resized below 800 px and JPEG-encoded before captioning.",
      },
      {
        kind: "bug",
        title: "The one wrong answer is a reasoning miss",
        text: "For \"Is there an iOS app?\" the page saying apps are Android-only was retrieved, but the model said \"not mentioned\" instead of inferring \"no\". Retrieval was right; the miss was in the answer step.",
      },
      {
        kind: "limit",
        title: "Limits, stated plainly",
        text: "The test corpus is small (35 chunks) and the same model family answers and judges. A larger, messier corpus and a second judge are next.",
      },
    ],
  },
  {
    id: "feature-flags",
    index: "B",
    title: "Feature Flag Service",
    tagline:
      "Self-hosted, LaunchDarkly-style flags. Flip a flag and every connected app has it in ~40 ms; if every server dies, apps keep working.",
    problem:
      "Shipping safely means turning features on for 10% of users, or only for pro users in Pune, without a redeploy. I built the whole platform: a 3-instance API behind nginx, real-time push, an SDK that survives outages, and failure drills that broke the live stack on purpose.",
    links: [{ label: "GitHub", url: "https://github.com/NayanKarIITP/feature-flag-service", icon: "github" }],
    stack: ["Python", "FastAPI", "asyncpg", "PostgreSQL 16", "Redis 7", "nginx", "SSE", "Docker Compose", "Prometheus", "k6", "GitHub Actions"],
    metrics: [
      { value: "~40 ms", label: "median flag propagation, 3 instances" },
      { value: "555 req/s", label: "peak under k6, 0 errors" },
      { value: "1.0 s", label: "SDK resync after a full outage" },
      { value: "48", label: "tests + end-to-end CI on the full stack" },
    ],
    features: [
      {
        title: "Targeting & sticky rollouts",
        text: "Boolean/string/number/JSON flags. Evaluation: off → user targets → ordered attribute rules (equals, in, contains, gt…) → default. Rollouts hash SHA-1(flag:user) so users keep their bucket when you go 10% → 20%.",
      },
      {
        title: "Real-time fan-out",
        text: "Postgres → Redis Pub/Sub → SSE across 3 nginx-balanced instances, with Last-Event-ID resume and a 304-aware polling fallback.",
      },
      {
        title: "Outage-proof Python SDK",
        text: "Evaluates locally with the same evaluator as the server, reconnects with jittered backoff, and keeps answering from its last config if every server is down.",
      },
      {
        title: "Dashboard & playground",
        text: "Toggle flags, edit rollouts and rules per environment, see live changes from teammates, and ask \"what does this user get, and why?\"",
      },
      {
        title: "Audit & hygiene",
        text: "Before/after audit rows written in the same transaction as the change; a stale-flag endpoint says which flags are safe to delete.",
      },
      {
        title: "Production hardening",
        text: "Per-SDK-key rate limiting (429 + Retry-After), body size limits, SHA-256 hashed keys, Prometheus metrics, JSON logs and request IDs.",
      },
    ],
    screenshots: [
      {
        src: "/projects/ff-storefront.png",
        alt: "Demo coffee store whose banner, checkout and payment button are controlled by feature flags, with a side panel explaining each flag's value",
        caption: "Demo store: every highlighted part is a flag, and the side panel explains which rule decided it.",
      },
      {
        src: "/projects/ff-admin-ui.png",
        alt: "Admin dashboard listing flags with switches, environments and a rollout editor",
        caption: "Admin dashboard: per-environment switches, percentage rollouts, targets and rules.",
      },
      {
        src: "/projects/ff-playground.png",
        alt: "Playground evaluating every flag for a given user and showing the matching rule",
        caption: "Playground: evaluate every flag for any user and see the matching rule.",
      },
    ],
    architecture: {
      layers: [
        { label: "Clients", boxes: ["Admin UI / CI", "Apps + Python SDK", "Thin clients · POST /evaluate"] },
        { label: "Edge", boxes: ["nginx · round-robin · runtime DNS"], highlight: true },
        { label: "API", boxes: ["api-1", "api-2", "api-3"] },
        { label: "Data", boxes: ["PostgreSQL 16 · source of truth + audit", "Redis 7 · cache + Pub/Sub", "Prometheus · /metrics"] },
      ],
      flowTitle: "A flag change, start to finish",
      flow: [
        "Admin's PUT lands on any instance through nginx.",
        "One Postgres transaction saves the rules, bumps the environment version and writes an audit row.",
        "That instance refreshes Redis, publishes {env, version} and pushes to its own SSE clients.",
        "Other instances get the Pub/Sub message, reload from Postgres and push to their clients.",
        "SDKs swap in the new config and evaluate locally, with no network call per flag check.",
      ],
    },
    results: {
      caption: "Measured with k6 and failure drills on Docker Desktop (method and every run in the repo's RESULTS.md)",
      head: ["Scenario", "Result"],
      rows: [
        ["Flag change reaching every SDK, 3 instances", "~40 ms median (10 runs, max 48.7 ms)"],
        ["POST /evaluate under k6, ramping to 50 users", "390–555 req/s over 4 runs, 0 errors"],
        ["One API instance killed", "320/320 requests OK through nginx, max 57 ms"],
        ["Redis stopped", "Every request served from Postgres, p50 60 ms"],
        ["All API instances stopped", "SDK keeps answering; back in sync 1.0 s after recovery"],
      ],
    },
    notes: [
      {
        kind: "bug",
        title: "60-second stall when an instance died",
        text: "nginx kept routing to the stopped container's old IP. Fixed with runtime DNS re-resolution: with one instance killed, 320/320 requests now succeed (max 57 ms).",
      },
      {
        kind: "bug",
        title: "8–12 s requests while Redis was down",
        text: "No socket timeouts, so every request waited on Redis first. Fixed with 0.5 s timeouts and a circuit breaker that falls back to Postgres.",
      },
      {
        kind: "bug",
        title: "Stale flags after Redis restarted",
        text: "Redis restored an old snapshot that nothing invalidated. Fixed by invalidating the cache automatically on reconnect.",
      },
      {
        kind: "decision",
        title: "Local evaluation in the SDK",
        text: "Shipping the whole config to the SDK means zero network calls per flag check and graceful degradation when the service is unreachable.",
      },
    ],
  },
]

const TABS = ["Overview", "Architecture", "Results", "Engineering"] as const
type Tab = (typeof TABS)[number]

function LinkButton({ link, primary }: { link: Link; primary?: boolean }) {
  const Icon = link.icon === "github" ? Github : link.icon === "demo" ? PlayCircle : BookOpen
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
        primary
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "border border-border bg-white/[0.03] hover:border-white/25"
      }`}
    >
      <Icon className="h-4 w-4" />
      {link.label}
      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
    </a>
  )
}

function Architecture({ study }: { study: CaseStudy }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-1">
        {study.architecture.layers.map((layer, i) => (
          <div key={layer.label}>
            <div className="flex items-stretch gap-3">
              <span className="w-24 flex-shrink-0 pt-2.5 text-right font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {layer.label}
              </span>
              <div
                className={`flex flex-1 flex-wrap gap-1.5 rounded-xl border p-2 ${
                  layer.highlight ? "border-primary/40 bg-primary/[0.06]" : "border-border bg-white/[0.02]"
                }`}
              >
                {layer.boxes.map((b) => (
                  <span key={b} className="rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs">
                    {b}
                  </span>
                ))}
              </div>
            </div>
            {i < study.architecture.layers.length - 1 && (
              <div className="flex gap-3">
                <span className="w-24 flex-shrink-0" />
                <ArrowDown className="mx-auto my-0.5 h-4 w-4 text-muted-foreground/60" />
              </div>
            )}
          </div>
        ))}
      </div>

      {study.architecture.flow ? (
        <div>
          <p className="mb-4 text-sm font-semibold">{study.architecture.flowTitle}</p>
          <ol className="space-y-3">
            {study.architecture.flow.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-foreground/80">
                <span className="grid h-6 w-6 flex-shrink-0 place-items-center rounded-full border border-primary/40 font-mono text-[11px] text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="space-y-3 text-sm text-foreground/80">
          <p className="font-semibold text-foreground">Why hybrid?</p>
          <p>
            Dense vectors understand meaning but miss exact identifiers like error codes and config keys. BM25 nails
            exact terms but misses paraphrases. Reciprocal Rank Fusion merges both rankings without having to tune
            score scales.
          </p>
          <p className="font-semibold text-foreground">Five ways to ask</p>
          <p>
            The same retriever powers five pipelines: fast streaming RAG (the default, and the one that's measured), an
            LCEL chain, a tool-using LangGraph agent, chain-of-thought, and Pydantic-typed structured output with a 0–100%
            confidence score.
          </p>
        </div>
      )}
    </div>
  )
}

function Results({ table }: { table: Table }) {
  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">{table.caption}</p>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-white/[0.03] font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <tr>
              {table.head.map((h) => (
                <th key={h} className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr
                key={i}
                className={`border-t border-border ${i === table.highlightRow ? "bg-primary/[0.07]" : ""}`}
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-4 py-3 ${j === 0 ? "text-foreground" : "font-mono text-foreground/80"} ${
                      i === table.highlightRow && j > 0 ? "text-primary" : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-3 text-sm text-foreground/75">{table.note}</p>}
    </div>
  )
}

const noteStyle = {
  bug: { icon: Bug, label: "Found & fixed", cls: "text-amber-300 border-amber-300/30 bg-amber-300/10" },
  decision: { icon: Wrench, label: "Design decision", cls: "text-sky-300 border-sky-300/30 bg-sky-300/10" },
  limit: { icon: Info, label: "Honest limit", cls: "text-zinc-300 border-zinc-300/25 bg-zinc-300/10" },
}

function Engineering({ notes }: { notes: Note[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {notes.map((n) => {
        const s = noteStyle[n.kind]
        const Icon = s.icon
        return (
          <div key={n.title} className="rounded-xl border border-border bg-white/[0.02] p-5">
            <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${s.cls}`}>
              <Icon className="h-3 w-3" /> {s.label}
            </span>
            <p className="mt-3 font-semibold">{n.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">{n.text}</p>
          </div>
        )
      })}
    </div>
  )
}

function Overview({ study }: { study: CaseStudy }) {
  const [shot, setShot] = useState(0)
  return (
    <div className="space-y-8">
      {study.screenshots && (
        <figure>
          <div className="overflow-hidden rounded-xl border border-border bg-white">
            <img
              src={study.screenshots[shot].src}
              alt={study.screenshots[shot].alt}
              className="aspect-[16/10] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm text-muted-foreground">{study.screenshots[shot].caption}</span>
            <span className="flex gap-1.5">
              {study.screenshots.map((s, i) => (
                <button
                  key={s.src}
                  onClick={() => setShot(i)}
                  aria-label={`Show screenshot ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${i === shot ? "w-6 bg-primary" : "w-3 bg-white/20 hover:bg-white/40"}`}
                />
              ))}
            </span>
          </figcaption>
        </figure>
      )}
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {study.features.map((f) => (
          <div key={f.title}>
            <p className="flex items-center gap-2 font-semibold">
              <Check className="h-4 w-4 text-primary" /> {f.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [tab, setTab] = useState<Tab>("Overview")

  return (
    <motion.article
      id={study.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden rounded-3xl border border-border bg-card/70"
    >
      {/* Header */}
      <div className="border-b border-border p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-muted-foreground">Case study {study.index}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{study.title}</h3>
            <p className="mt-3 text-lg text-foreground/85">{study.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{study.problem}</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:flex-shrink-0 lg:flex-nowrap">
            {study.links.map((l, i) => (
              <LinkButton key={l.url} link={l} primary={i === 0} />
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {study.metrics.map((m) => (
            <div key={m.label} className="bg-card p-4">
              <p className="font-mono text-xl font-semibold text-primary sm:text-2xl">{m.value}</p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {study.stack.map((t) => (
            <span key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div role="tablist" aria-label={`${study.title} details`} className="flex gap-1 overflow-x-auto border-b border-border px-4 sm:px-6">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`relative whitespace-nowrap px-3 py-3.5 text-sm transition-colors ${
              tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
            {tab === t && (
              <motion.span layoutId={`tab-${study.id}`} className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      <div className="p-6 sm:p-8" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {tab === "Overview" && <Overview study={study} />}
            {tab === "Architecture" && <Architecture study={study} />}
            {tab === "Results" && <Results table={study.results} />}
            {tab === "Engineering" && <Engineering notes={study.notes} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 · Case studies"
          title={
            <>
              Two systems, <span className="text-gradient">measured end to end</span>
            </>
          }
          intro="Not just features: architecture, benchmark numbers, the bugs I found by breaking things on purpose, and the trade-offs behind each decision."
        />
        <div className="space-y-10">
          {studies.map((s) => (
            <CaseStudyCard key={s.id} study={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
