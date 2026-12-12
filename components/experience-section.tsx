import { Section, StackLine } from "@/components/section-heading"

const jobs = [
  {
    company: "NYX",
    role: "AI & Backend Intern",
    where: "Bangalore, onsite",
    period: "Oct – Dec 2026",
    points: [
      <>
        Built the edit-impact classifier (<code>classify_edit_impact</code>) in the campaign orchestrator. When a user
        revises a campaign plan, it decides whether the change can be patched without calling an LLM, sent only to the
        planner agent that owns it (timeline, location, targeting, budget, ad copy or creatives), or needs a full
        re-run, as with structural changes or budget shifts of 0.5× or less and 2× or more.
      </>,
      <>
        Wrote the brief and review-edit parsing in CampaignBrain (AsyncOpenAI): fast paths that skip the model when a
        brief is already complete, reasoning settings chosen per model, and repair passes for edits that contain
        several updates. Added a vision-LLM check (<code>check_rendered_text</code>) in nyx_pixeo that reads each
        generated ad and verifies the headline and CTA letter by letter. It fails open, so an outage in the check never
        blocks a campaign.
      </>,
      <>
        Added pre-launch Google Ads policy repair (<code>repairGoogleAdsPolicyRisks</code>) to the Fastify/TypeScript
        backend. It removes unverified claims, rewrites restricted personalization copy and turns off sensitive
        lead-form targeting. Also wrote Python keyword filters that drop generic buzzwords, sentence fragments and
        internal system IDs.
      </>,
    ],
    stack: ["Python", "TypeScript", "Fastify", "OpenAI API", "Multi-agent systems"],
  },
  {
    company: "TalentXM",
    role: "AI/ML Intern",
    where: "Healthcare",
    period: "May – Aug 2026",
    points: [
      <>
        Built a Claims Analysis Genie on Workato Agentic Studio that analyzes denied healthcare claims from start to
        finish, using MCP Skills, Optum APIs and OpenAI.
      </>,
      <>
        Split the process into five workflows: payer resolution, claim status lookup, denial detail extraction, AI
        classification and claim routing.
      </>,
      <>
        Wrote reusable MCP Skills that produce a structured report for each claim, with CARC/RARC codes, a
        recoverability score, appeal eligibility and recommended next steps.
      </>,
    ],
    stack: ["Workato Agentic Studio", "MCP", "OpenAI API", "Optum APIs"],
  },
  {
    company: "IIT Patna",
    role: "Research Intern",
    where: "Soft skills assessment platform",
    period: "Jun – Oct 2025",
    points: [
      <>
        Built a full-stack assessment platform with Next.js, Tailwind CSS, Prisma and SQLite that holds 270+ questions
        across several modules.
      </>,
      <>Built the admin side: module and question management, user roles, bulk Excel upload and test settings.</>,
      <>
        Wrote Excel import and export for multiple-choice and open-ended questions, kept in sync with the database,
        with scoring by skill.
      </>,
    ],
    stack: ["Next.js", "Tailwind CSS", "Prisma", "SQLite"],
    link: { label: "Source", url: "https://github.com/NayanKarIITP/Soft_Skill_Assessment" },
  },
]

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-12">
        {jobs.map((job) => (
          <article key={job.company}>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold">
                {job.company}
                <span className="font-normal text-muted-foreground"> · {job.role}</span>
              </h3>
              <p className="whitespace-nowrap text-sm tabular-nums text-muted-foreground">{job.period}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              {job.where}
              {job.link && (
                <>
                  {" · "}
                  <a href={job.link.url} target="_blank" rel="noopener noreferrer" className="link">
                    {job.link.label}
                  </a>
                </>
              )}
            </p>

            <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-muted-foreground/60 [&_code]:rounded [&_code]:bg-muted [&_code]:px-[3px] [&_code]:font-mono [&_code]:text-[0.85em]">
              {job.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <StackLine items={job.stack} />
          </article>
        ))}
      </div>
    </Section>
  )
}
