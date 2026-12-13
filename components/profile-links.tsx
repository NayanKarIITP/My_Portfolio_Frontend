import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiLeetcode } from "react-icons/si"
import { site } from "@/lib/site"

export const profiles = [
  { label: "GitHub", handle: "NayanKarIITP", href: site.github, Icon: FaGithub },
  { label: "LinkedIn", handle: "nayankar123", href: site.linkedin, Icon: FaLinkedin },
  { label: "LeetCode", handle: "NayanKar_CS", href: site.leetcode, Icon: SiLeetcode },
]

/** Icon links to GitHub, LinkedIn and LeetCode. */
export function ProfileIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {profiles.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="text-[#8fa3c4] transition-colors hover:text-white"
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
