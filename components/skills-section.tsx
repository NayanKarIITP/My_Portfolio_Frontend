import { Section } from "@/components/section-heading"

const groups = [
  { title: "Languages", skills: "Python, TypeScript, C++, SQL" },
  {
    title: "Backend",
    skills:
      "FastAPI, Node.js, Express.js, Fastify, Next.js, REST APIs, microservices, async programming, server-sent events, Pub/Sub, authentication and authorization (JWT, RBAC), API integration",
  },
  { title: "Databases & caching", skills: "PostgreSQL, Redis, MongoDB, SQLite, Prisma" },
  {
    title: "AI / ML",
    skills: "LLMs, OpenAI API, MCP, RAG, LangChain, LangGraph, Qdrant, fine-tuning (LoRA, DPO), RAGAS, Workato",
  },
  {
    title: "DevOps & testing",
    skills: "Docker, Docker Compose, nginx, GitHub Actions (CI/CD), Git, pytest, k6, Prometheus, Postman",
  },
]

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-border border-y border-border">
        {groups.map((g) => (
          <div key={g.title} className="grid gap-1 py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="font-medium">{g.title}</dt>
            <dd className="leading-relaxed text-muted-foreground">{g.skills}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
