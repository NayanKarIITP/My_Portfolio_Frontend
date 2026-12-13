import { PixelSky } from "@/components/pixel-sky"
import { CONTAINER, Window } from "@/components/section-heading"
import { FileText } from "lucide-react"
import { profiles } from "@/components/profile-links"
import { site, whatsappLink } from "@/lib/site"

const textLinks = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "WhatsApp", href: whatsappLink() },
]

const btn =
  "inline-flex items-center gap-2 px-3.5 py-2 font-mono text-[0.75rem] font-semibold uppercase tracking-[0.12em] transition-all"
const glowBtn = `${btn} border border-primary bg-primary/10 text-white shadow-[0_0_14px_rgba(47,155,255,0.4)] hover:bg-primary/25 hover:shadow-[0_0_22px_rgba(47,155,255,0.7)]`

const facts = [
  { label: "Education", value: "IIT Patna · CPI 8.50" },
  { label: "Graduating", value: "2027" },
  { label: "Based in", value: "Bengaluru, India" },
  { label: "Looking for", value: "AI & backend roles" },
]

export default function HeroSection() {
  return (
    <section id="top" className="relative -mt-14">
      {/* Pixel-art sky, full width */}
      <div className="absolute inset-x-0 top-0 h-[80vh] min-h-[580px] max-h-[900px] overflow-hidden">
        <PixelSky />
        {/* Darken the top behind the nav, and fade the bottom into the page */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#05070d]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#05070d] to-transparent" />
      </div>

      <div className={`relative pt-36 sm:pt-44 lg:pt-48 ${CONTAINER}`}>
        <p className="label text-center !text-[#cfe3ff]">■ AI &amp; Backend Engineer · Bengaluru</p>
        <h1 className="mt-5 text-center font-serif font-medium leading-[0.95] tracking-tight text-white [text-shadow:0_2px_24px_rgba(5,7,13,0.6)]">
          <span className="block text-6xl sm:text-8xl xl:text-[7.5rem]">Nayan Kar</span>
          <span className="mt-3 block text-[1.9rem] italic leading-tight text-[#dbe9ff] sm:text-5xl xl:text-6xl">
            builds backends and LLM-based applications.
          </span>
        </h1>

        <Window
          title="README.md"
          className="mx-auto mt-14 max-w-6xl sm:mt-20"
          bodyClassName="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8 xl:grid-cols-[auto_1fr_15rem] xl:gap-10"
        >
          <img
            src="/NK.png"
            alt="Photo of Nayan Kar"
            width={128}
            height={128}
            className="h-24 w-24 border border-[#8fa3c4]/35 object-cover sm:h-32 sm:w-32"
          />

          <div className="min-w-0">
            <div className="max-w-[62ch] space-y-4 text-[1.0625rem] leading-relaxed">
              <p>
                I&apos;m a final-year student of Computer Science and Data Analytics at IIT Patna. Most of my work is on
                backend services and LLM-based applications, in Python, FastAPI and Node.js.
              </p>
              <p>
                From October to December 2026 I&apos;m an AI &amp; Backend intern at{" "}
                <strong className="font-semibold">NYX</strong> in Bangalore, working on the multi-agent system that plans
                and revises ad campaigns. Before that I built healthcare claim-analysis workflows at TalentXM. I&apos;m
                looking for AI and backend engineering roles.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-primary text-primary-foreground shadow-[0_0_18px_rgba(47,155,255,0.55)] hover:opacity-90`}
              >
                <FileText className="h-4 w-4" /> Resume
              </a>
              {profiles.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={glowBtn}>
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
              {textLinks.map((l) => (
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

          {/* Quick facts: a separate column on wide screens, a row below on smaller ones */}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#8fa3c4]/25 pt-5 sm:col-span-2 sm:grid-cols-4 xl:col-span-1 xl:grid-cols-1 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Window>
      </div>
      <div className="h-6 sm:h-10" />
    </section>
  )
}
