import { PixelSky } from "@/components/pixel-sky"
import { site, whatsappLink } from "@/lib/site"

const links = [
  { label: "Resume", href: site.resume },
  { label: "Email", href: `mailto:${site.email}` },
  { label: "WhatsApp", href: whatsappLink() },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
  { label: "LeetCode", href: site.leetcode },
]

export default function HeroSection() {
  return (
    <section id="top" className="relative -mt-14">
      {/* Pixel-art sky, full width */}
      <div className="absolute inset-x-0 top-0 h-[78vh] min-h-[560px] max-h-[860px] overflow-hidden">
        <PixelSky />
        {/* Darken the top behind the nav, and fade the bottom into the page */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#110f2e]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#110f2e] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[60rem] px-5 pt-36 sm:px-8 sm:pt-44">
        <p className="label text-center !text-[#d9d5ff]">■ AI &amp; Backend Engineer · Bengaluru</p>
        <h1 className="mt-5 text-center font-serif font-medium leading-[0.95] tracking-tight text-white [text-shadow:0_2px_24px_rgba(17,15,46,0.6)]">
          <span className="block text-6xl sm:text-8xl">Nayan Kar</span>
          <span className="mt-3 block text-[1.9rem] italic leading-tight text-[#e4e0ff] sm:text-5xl">
            builds backends and LLM-based applications.
          </span>
        </h1>

        {/* Intro panel, styled like a small window */}
        <div className="mx-auto mt-14 max-w-3xl border border-[#aaa6d8]/35 bg-[#17143f]/90 shadow-[8px_8px_0_0_rgba(85,72,194,0.45)] backdrop-blur-sm sm:mt-20">
          <div className="flex items-center justify-between border-b border-[#aaa6d8]/35 px-4 py-2.5">
            <span className="label !text-foreground">■ README.md</span>
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 border border-[#aaa6d8]/60" />
              <span className="h-2.5 w-2.5 border border-[#aaa6d8]/60" />
              <span className="h-2.5 w-2.5 bg-primary" />
            </span>
          </div>

          <div className="flex flex-col gap-6 p-5 sm:flex-row sm:gap-8 sm:p-8">
            <img
              src="/NK.png"
              alt="Photo of Nayan Kar"
              width={112}
              height={112}
              className="h-24 w-24 flex-shrink-0 border border-[#aaa6d8]/35 object-cover sm:h-28 sm:w-28"
            />
            <div className="min-w-0">
              <div className="space-y-4 text-[1.0625rem] leading-relaxed">
                <p>
                  I&apos;m a final-year student of Computer Science and Data Analytics at IIT Patna. Most of my work is
                  on backend services and LLM-based applications, in Python, FastAPI and Node.js.
                </p>
                <p>
                  From October to December 2026 I&apos;m an AI &amp; Backend intern at{" "}
                  <strong className="font-semibold">NYX</strong> in Bangalore, working on the multi-agent system that
                  plans and revises ad campaigns. Before that I built healthcare claim-analysis workflows at TalentXM.
                  I&apos;m looking for AI and backend engineering roles.
                </p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="h-14 sm:h-16" />
    </section>
  )
}
