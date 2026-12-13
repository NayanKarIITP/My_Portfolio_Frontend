"use client"

import { useEffect, useState } from "react"
import { FaGithub } from "react-icons/fa"
import { site } from "@/lib/site"
import { CONTAINER } from "@/components/section-heading"

const navItems = [
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-[#05070d]/90 backdrop-blur" : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className={`flex h-14 items-center justify-between gap-4 ${CONTAINER}`}>
        <a href="#top" className="font-serif text-xl font-medium tracking-tight text-white">
          {site.name}
        </a>
        <div className="flex items-center gap-5 text-sm">
          <ul className="hidden items-center gap-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#cfe3ff] md:flex">
            {navItems.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#cfe3ff] hover:text-white md:hidden">
            Contact
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-2 border border-primary bg-primary/10 px-3 py-[0.4rem] font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_0_14px_rgba(47,155,255,0.45)] transition-all hover:bg-primary/25 hover:shadow-[0_0_22px_rgba(47,155,255,0.7)]"
          >
            <FaGithub className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary px-3.5 py-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  )
}
