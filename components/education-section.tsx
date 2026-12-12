import { PANEL, Section } from "@/components/section-heading"
import { site } from "@/lib/site"

export function EducationSection() {
  return (
    <Section id="education" title="Education" seed={41}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className={`p-6 sm:p-8 ${PANEL}`}>
          <p className="label tabular-nums">2023 – 2027 (expected)</p>
          <h3 className="mt-3 font-serif text-2xl font-medium lg:text-3xl">Indian Institute of Technology Patna</h3>
          <p className="mt-2">B.S. in Computer Science and Data Analytics</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="font-serif text-5xl font-medium text-primary">8.50</span>
            <span className="text-muted-foreground">/ 10 CPI</span>
          </p>
          <p className="mt-6 border-t border-border pt-5 leading-relaxed text-muted-foreground">
            Coursework: data structures and algorithms, DBMS, operating systems, computer networks, machine learning,
            deep learning.
          </p>
        </div>

        <div>
          <h3 className="label">Achievements and certifications</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border leading-relaxed">
            <li className="py-4">Google Big Code 2026: advanced to the second phase.</li>
            <li className="py-4">IIT Patna Merit Scholarship, 2023 to present.</li>
            <li className="py-4">
              <a href={site.leetcode} target="_blank" rel="noopener noreferrer" className="link">
                LeetCode
              </a>{" "}
              rating 1684 (top 14.48%), global rank 1931, 450+ problems solved.
            </li>
            <li className="py-4">
              Certifications: Workato Foundations Level 1 (2026), Oracle AI Foundations Associate, Decode DSA in C++.
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}
