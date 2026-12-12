"use client"

import { motion } from "framer-motion"
import { Brain, Code2, Database, Server, Wrench } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const groups = [
  {
    title: "AI / ML",
    icon: Brain,
    skills: ["LLMs", "OpenAI API", "MCP", "RAG", "LangChain", "LangGraph", "Qdrant", "Fine-tuning (LoRA, DPO)", "RAGAS", "Workato"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["FastAPI", "Node.js", "Express.js", "Fastify", "Next.js", "REST APIs", "Microservices", "Async programming", "Server-Sent Events", "Pub/Sub", "Auth (JWT, RBAC)", "API integration"],
  },
  { title: "Languages", icon: Code2, skills: ["Python", "TypeScript", "C++", "SQL"] },
  { title: "Databases & Caching", icon: Database, skills: ["PostgreSQL", "Redis", "MongoDB", "SQLite", "Prisma"] },
  {
    title: "DevOps & Testing",
    icon: Wrench,
    skills: ["Docker", "Docker Compose", "nginx", "GitHub Actions (CI/CD)", "Git", "pytest", "k6", "Prometheus", "Postman"],
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="04 · Skills" title="Tools I use to ship" />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {groups.map((g, i) => {
            const Icon = g.icon
            // First two groups are the widest: they're the core of what I do.
            const span = i < 2 ? "lg:col-span-3" : "lg:col-span-2"
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className={`rounded-2xl border border-border bg-card/60 p-6 ${span}`}
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-semibold">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-border bg-white/[0.03] px-2.5 py-1.5 text-sm text-foreground/85 transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
