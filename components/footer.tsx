import { Github, Linkedin, Mail } from "lucide-react"
import { SiLeetcode } from "react-icons/si"
import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          © 2026 {site.name} · {site.role} · {site.location}
        </p>
        <div className="flex items-center gap-4 text-muted-foreground">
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
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
