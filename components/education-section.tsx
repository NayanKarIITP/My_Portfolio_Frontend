import { Section } from "@/components/section-heading"
import { site } from "@/lib/site"

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold">Indian Institute of Technology Patna</h3>
        <p className="whitespace-nowrap text-sm tabular-nums text-muted-foreground">2023 – 2027 (expected)</p>
      </div>
      <p>B.S. in Computer Science and Data Analytics · CPI 8.50 / 10</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Coursework: data structures and algorithms, DBMS, operating systems, computer networks, machine learning, deep
        learning.
      </p>

      <h3 className="mt-10 text-lg font-semibold">Achievements and certifications</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-muted-foreground/60">
        <li>Google Big Code 2026: advanced to the second phase.</li>
        <li>IIT Patna Merit Scholarship, 2023 to present.</li>
        <li>
          <a href={site.leetcode} target="_blank" rel="noopener noreferrer" className="link">
            LeetCode
          </a>{" "}
          rating 1684 (top 14.48%), global rank 1931, 450+ problems solved.
        </li>
        <li>Certifications: Workato Foundations Level 1 (2026), Oracle AI Foundations Associate, Decode DSA in C++.</li>
      </ul>
    </Section>
  )
}
