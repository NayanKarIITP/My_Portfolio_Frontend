import { PANEL, Section } from "@/components/section-heading"

const groups: { title: string; skills: string; span: string }[] = [
  { title: "Languages",
    span: "xl:col-span-2", skills: "Python, TypeScript, C++, SQL" },
  {
    title: "Backend",
    span: "md:col-span-2 xl:col-span-3",
    skills:
      "FastAPI, Node.js, Express.js, Fastify, Next.js, REST APIs, microservices, async programming, server-sent events, Pub/Sub, authentication and authorization (JWT, RBAC), API integration",
  },
  { title: "Databases & caching",
    span: "xl:col-span-2", skills: "PostgreSQL, Redis, MongoDB, SQLite, Prisma" },
  {
    title: "AI / ML",
    span: "md:col-span-2 xl:col-span-3",
    skills: "LLMs, OpenAI API, MCP, RAG, LangChain, LangGraph, Qdrant, fine-tuning (LoRA, DPO), RAGAS, Workato",
  },
  {
    title: "DevOps & testing",
    span: "md:col-span-2 xl:col-span-2",
    skills: "Docker, Docker Compose, nginx, GitHub Actions (CI/CD), Git, pytest, k6, Prometheus, Postman",
  },
]

export default function SkillsSection() {
  // Backend and AI first: they are what I'm applying for.
  const order = ["Backend", "AI / ML", "Languages", "Databases & caching", "DevOps & testing"]
  const sorted = order.map((t) => groups.find((g) => g.title === t)!)
  return (
    <Section id="skills" title="Skills" seed={37}>
      <dl className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
        {sorted.map((g) => (
          <div key={g.title} className={`p-5 sm:p-6 ${PANEL} ${g.span}`}>
            <dt className="label !text-foreground">■ {g.title}</dt>
            <dd className="mt-3 leading-relaxed text-muted-foreground">{g.skills}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
