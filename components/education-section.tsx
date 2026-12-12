"use client"

import { motion } from "framer-motion"
import { Award, GraduationCap, Trophy, Code2, BadgeCheck } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { site } from "@/lib/site"

const achievements = [
  { icon: Trophy, title: "Google Big Code 2026", text: "Advanced to the second phase." },
  { icon: Award, title: "IIT Patna Merit Scholarship", text: "2023 – present." },
  {
    icon: Code2,
    title: "LeetCode 1684 · top 14.48%",
    text: "Global rank 1931, 450+ problems solved.",
    href: site.leetcode,
  },
]

const certifications = ["Workato Foundations Level 1 (2026)", "Oracle AI Foundations Associate", "Decode DSA in C++"]

const coursework = [
  "Data Structures & Algorithms",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "Machine Learning",
  "Deep Learning",
]

export function EducationSection() {
  return (
    <section id="education" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="05 · Education & achievements" title="Foundations" />

        <div className="grid gap-4 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-border bg-card/60 p-7 lg:col-span-3"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">2023 – 2027 (expected)</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">Indian Institute of Technology Patna</h3>
            <p className="mt-1 text-foreground/80">B.S. in Computer Science and Data Analytics</p>
            <p className="mt-4 inline-flex items-baseline gap-2 rounded-lg border border-primary/30 bg-primary/[0.07] px-3 py-1.5">
              <span className="font-mono text-xl font-semibold text-primary">8.50</span>
              <span className="text-sm text-muted-foreground">/ 10 CPI</span>
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Relevant coursework</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {coursework.map((c) => (
                <span key={c} className="rounded-md bg-white/[0.05] px-2 py-1 text-xs text-foreground/80">
                  {c}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {achievements.map((a, i) => {
              const Icon = a.icon
              const inner = (
                <>
                  <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-white/[0.05] text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-sm text-muted-foreground">{a.text}</p>
                  </div>
                </>
              )
              const cls =
                "flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-white/20"
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.div>
              )
            })}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-2xl border border-border bg-card/60 p-5"
            >
              <p className="mb-3 flex items-center gap-2 font-semibold">
                <BadgeCheck className="h-4 w-4 text-primary" /> Certifications
              </p>
              <ul className="space-y-1.5 text-sm text-foreground/80">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
