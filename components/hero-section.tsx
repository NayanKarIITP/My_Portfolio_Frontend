"use client"

import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Sparkles } from "lucide-react"
import { SiLeetcode } from "react-icons/si"
import { FaWhatsapp } from "react-icons/fa"
import { site, whatsappLink } from "@/lib/site"

const stats = [
  { value: "3", label: "AI / backend internships", sub: "NYX · TalentXM · IIT Patna" },
  { value: "~40 ms", label: "flag change to every client", sub: "Feature Flag Service" },
  { value: "555 req/s", label: "load-tested, 0 errors", sub: "k6 · 3 nginx-balanced APIs" },
  { value: "0.97", label: "answer accuracy on eval set", sub: "DocIQ hybrid RAG" },
  { value: "1684", label: "LeetCode rating · top 14.48%", sub: "450+ problems solved" },
]

const snapshot = [
  { icon: Briefcase, label: "Looking for", value: "AI & Backend Engineer roles" },
  { icon: GraduationCap, label: "Education", value: "IIT Patna · CS & Data Analytics · CPI 8.50" },
  { icon: Sparkles, label: "Latest", value: "AI & Backend Intern, NYX (Oct–Dec 2026)" },
  { icon: MapPin, label: "Based in", value: site.location },
]

export default function HeroSection() {
  return (
    <section id="top" className="relative px-5 pb-16 pt-32 sm:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-[1.25fr_1fr]">
          {/* Left: pitch */}
          <div>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--d": "0ms" } as React.CSSProperties}
              className="reveal mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-primary hover:bg-primary/15"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Open to AI &amp; Backend Engineer roles · Graduating 2027
            </a>

            <p style={{ "--d": "80ms" } as React.CSSProperties} className="reveal eyebrow mb-3">
              {site.name} — {site.role}
            </p>

            <h1
              style={{ "--d": "160ms" } as React.CSSProperties}
              className="reveal text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
            >
              I build <span className="text-gradient">backend services</span> and LLM-based applications that keep
              working when things break.
            </h1>

            <p
              style={{ "--d": "240ms" } as React.CSSProperties}
              className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              Backend and AI engineer with internship experience building REST APIs, microservices and LLM-based
              applications in Python, FastAPI and Node.js. Recently: multi-agent ad-campaign orchestration at NYX, a
              real-time feature-flag service and a multimodal agentic RAG system.
            </p>

            <div
              style={{ "--d": "320ms" } as React.CSSProperties}
              className="reveal mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-[#06290f] shadow-[0_8px_30px_-8px_rgba(37,211,102,0.6)] transition-transform hover:scale-[1.03]"
              >
                <FaWhatsapp className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white/[0.03] px-5 py-3 font-medium transition-colors hover:border-white/25"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <a
                href="#case-studies"
                className="inline-flex items-center gap-1.5 px-2 py-3 font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                See my work <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div
              style={{ "--d": "400ms" } as React.CSSProperties}
              className="reveal mt-8 flex items-center gap-5 text-muted-foreground"
            >
              {[
                { href: site.github, icon: Github, label: "GitHub" },
                { href: site.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: site.leetcode, icon: SiLeetcode, label: "LeetCode" },
                { href: `mailto:${site.email}`, icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-colors hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: recruiter snapshot */}
          <div
            style={{ "--d": "300ms" } as React.CSSProperties}
            className="reveal relative rounded-2xl border border-border bg-card/80 p-6 shadow-2xl shadow-black/40 backdrop-blur"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">recruiter_snapshot.json</span>
            </div>

            <div className="flex items-center gap-4">
              <img
                src="/NK.png"
                alt="Nayan Kar"
                className="h-16 w-16 rounded-xl border border-border object-cover"
              />
              <div>
                <p className="text-lg font-semibold">{site.name}</p>
                <p className="text-sm text-primary">{site.role}</p>
              </div>
            </div>

            <dl className="mt-6 space-y-4">
              {snapshot.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-sm">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Python", "FastAPI", "TypeScript", "LangGraph", "PostgreSQL", "Redis", "Docker"].map((t) => (
                <span key={t} className="rounded-md border border-border bg-white/[0.03] px-2 py-1 font-mono text-[11px]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Proof strip */}
        <div
          className="reveal mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-5"
          style={{ gap: "1px", "--d": "500ms" } as React.CSSProperties}
        >
          {stats.map((s, i) => (
            <div key={s.label} className={`bg-background p-5 ${i === stats.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}>
              <p className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">{s.value}</p>
              <p className="mt-1 text-sm text-foreground/85">{s.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
