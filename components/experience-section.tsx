"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"

type Point = { lead?: string; text: string }

const experience: {
  role: string
  company: string
  meta: string
  period: string
  current?: boolean
  points: Point[]
  stack: string[]
}[] = [
  {
    role: "AI & Backend Intern",
    company: "NYX",
    meta: "Onsite · Bangalore",
    period: "Oct 2026 – Dec 2026",
    current: true,
    points: [
      {
        lead: "Selective multi-agent edit orchestration.",
        text: "Built deterministic edit-impact classification (classify_edit_impact) in campaign_orchestrator (Python), routing campaign plan revisions (timeline, location, targeting, budget splits, ad copy and creatives) to targeted planner agents or zero-LLM patches, while escalating structural and large budget shifts (≤ 0.5× / ≥ 2.0×) to full workflow re-runs.",
      },
      {
        lead: "LLM intent parsing & vision quality control.",
        text: "Engineered structured brief and review-edit parsing in CampaignBrain (AsyncOpenAI) with deterministic fast-paths for complete briefs, model-aware reasoning parameter routing and automated multi-update repair passes; paired with fail-open multimodal Vision-LLM text QC (check_rendered_text) in nyx_pixeo to verify generated ad headlines and CTAs glyph-by-glyph.",
      },
      {
        lead: "Pre-launch policy auto-repair & keyword guardrails.",
        text: "Implemented deterministic pre-launch Google Ads policy sanitization (repairGoogleAdsPolicyRisks) in the Fastify/TypeScript backend to strip unverified claims, rewrite restricted personalization copy and disable sensitive lead-form targeting, alongside Python keyword enrichment filters that remove generic buzzwords, sentence fragments and internal system IDs.",
      },
    ],
    stack: ["Python", "TypeScript", "Fastify", "AsyncOpenAI", "Multi-agent", "Vision LLM"],
  },
  {
    role: "AI/ML Intern",
    company: "TalentXM",
    meta: "Healthcare AI",
    period: "May 2026 – Aug 2026",
    points: [
      {
        text: "Developed an AI-powered Claims Analysis Genie using Workato Agentic Studio, MCP Skills, Optum APIs and OpenAI to automate end-to-end denied healthcare claim analysis.",
      },
      {
        text: "Built and orchestrated 5 modular automation workflows for payer resolution, claim status retrieval, denial detail extraction, AI-powered classification and intelligent claim routing.",
      },
      {
        text: "Designed reusable MCP Skills and conversational AI workflows that generate structured claim analysis reports with CARC/RARC codes, recoverability scores, appeal eligibility and actionable recommendations.",
      },
    ],
    stack: ["Workato Agentic Studio", "MCP", "OpenAI", "Optum APIs"],
  },
  {
    role: "Research Intern",
    company: "IIT Patna",
    meta: "Soft Skills Assessment Platform",
    period: "Jun 2025 – Oct 2025",
    points: [
      {
        text: "Architected a full-stack Soft Skills Assessment Platform using Next.js, Tailwind CSS, Prisma and SQLite, managing 270+ assessment questions across multiple modules.",
      },
      {
        text: "Created an admin management system covering module/question CRUD, user-role management, bulk Excel uploads and assessment configuration.",
      },
      {
        text: "Automated Excel import/export pipelines for MCQ and open-ended questions with database synchronization and feature-based scoring.",
      },
    ],
    stack: ["Next.js", "Tailwind CSS", "Prisma", "SQLite", "RBAC"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="01 · Experience" title="Where I've shipped" />

        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-10">
          {experience.map((job, i) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative"
            >
              <span
                className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-background sm:-left-[47px] ${
                  job.current ? "bg-primary shadow-[0_0_0_4px_rgba(198,242,78,0.15)]" : "bg-white/30"
                }`}
              />
              <div className="rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-white/20 sm:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">
                      {job.role} <span className="text-muted-foreground">@</span>{" "}
                      <span className="text-primary">{job.company}</span>
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{job.meta}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground sm:pt-1.5">{job.period}</span>
                </div>

                <ul className="mt-5 space-y-3">
                  {job.points.map((p, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-foreground/80">
                      <span className="mt-[9px] h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                      <span>
                        {p.lead && <strong className="font-semibold text-foreground">{p.lead} </strong>}
                        {p.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((t) => (
                    <span key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
