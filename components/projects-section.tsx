"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { site } from "@/lib/site"

const projects = [
  {
    title: "AI Career Copilot",
    description:
      "Career assistant that analyzes resumes, tracks behavioral signals and gives real-time interview feedback using computer vision.",
    tags: ["Python", "OpenCV", "MediaPipe", "Gemini API", "MongoDB"],
    links: [
      { label: "Live", url: "https://carrier-copilot.vercel.app/" },
      { label: "Frontend", url: "https://github.com/NayanKarIITP/CarrierCopilot_Frontend" },
      { label: "Backend", url: "https://github.com/NayanKarIITP/CarrierCopilot" },
    ],
  },
  {
    title: "Financial Sentiment Stock Predictor",
    description:
      "End-to-end ML system predicting stock movement from FinBERT news sentiment and technical indicators, with SHAP explainability and MLflow tracking.",
    tags: ["Python", "XGBoost", "FinBERT", "FastAPI", "MLflow", "SHAP"],
    links: [{ label: "GitHub", url: "https://github.com/NayanKarIITP/financial-sentiment-predictor" }],
  },
  {
    title: "Soft Skills Assessment Platform",
    description:
      "IIT Patna research project: 270+ questions across modules, admin CRUD, role management, bulk Excel import/export and feature-based scoring.",
    tags: ["Next.js", "Prisma", "SQLite", "Tailwind CSS", "RBAC"],
    links: [{ label: "GitHub", url: "https://github.com/NayanKarIITP/Soft_Skill_Assessment" }],
  },
  {
    title: "TechTribe — Developer Social Platform",
    description: "Social platform for developers to connect, collaborate on projects and chat in real time.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "WebSockets"],
    links: [
      { label: "Live", url: "https://techtribe-delta.vercel.app/" },
      { label: "Web", url: "https://github.com/NayanKarIITP/DevTinde_Web" },
      { label: "Server", url: "https://github.com/NayanKarIITP/devTinder" },
    ],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="03 · More projects" title="Other things I've built" />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="group flex flex-col rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-white/20"
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4 text-sm">
                {p.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label === "Live" ? null : <Github className="h-3.5 w-3.5" />}
                    {l.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Github className="h-4 w-4" /> More on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  )
}
