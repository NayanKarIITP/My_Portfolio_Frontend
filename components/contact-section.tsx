"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, Copy, Github, Linkedin, Mail, Phone, Send, FileText, ArrowUpRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { mailtoLink, site, whatsappLink } from "@/lib/site"

// No backend: messages are composed here and sent through the visitor's own WhatsApp or email app.

const presets = [
  { label: "Interview invite", text: "We'd like to invite you to interview for an AI / Backend Engineer role." },
  { label: "Internship / full-time role", text: "I'd like to discuss a role on our team that matches your experience." },
  { label: "Project collaboration", text: "I have a project I'd like to collaborate with you on." },
]

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      /* clipboard blocked: the visible text can still be selected manually */
    }
  }
  return { copied, copy }
}

export default function ContactSection() {
  const [name, setName] = useState("")
  const [company, setCompany] = useState("")
  const [message, setMessage] = useState("")
  const { copied, copy } = useCopy()

  const composed = () => {
    const who = [name.trim(), company.trim() && `from ${company.trim()}`].filter(Boolean).join(" ")
    const intro = who ? `Hi Nayan, this is ${who}.` : "Hi Nayan,"
    const body = message.trim() || "I came across your portfolio and would like to connect."
    return `${intro}\n\n${body}`
  }

  const subject = company.trim() ? `Opportunity at ${company.trim()}` : "Reaching out from your portfolio"

  return (
    <section id="contact" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card/70 p-4 sm:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/15 blur-[100px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            {/* Left: pitch + direct channels */}
            <div className="min-w-0">
              <p className="eyebrow mb-3">06 · Contact</p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Hiring for AI or backend? <span className="text-gradient">Let&apos;s talk.</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                The fastest way to reach me is WhatsApp. Tap below and a chat with me opens right away, on your phone
                or on WhatsApp Web.
              </p>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex items-center justify-between gap-3 rounded-2xl bg-[#25D366] p-4 sm:p-5 text-[#06290f] shadow-[0_10px_40px_-12px_rgba(37,211,102,0.7)] transition-transform hover:scale-[1.015]"
              >
                <span className="flex items-center gap-4">
                  <FaWhatsapp className="h-8 w-8 flex-shrink-0 sm:h-9 sm:w-9" />
                  <span>
                    <span className="block text-lg font-semibold">Chat on WhatsApp</span>
                    <span className="block text-sm opacity-80">{site.phoneDisplay} · opens a chat with me</span>
                  </span>
                </span>
                <ArrowUpRight className="h-5 w-5" />
              </a>

              <div className="mt-4 space-y-3">
                {[
                  { key: "email", icon: Mail, label: site.email, href: `mailto:${site.email}`, copyValue: site.email },
                  { key: "phone", icon: Phone, label: site.phoneDisplay, href: `tel:${site.phoneE164}`, copyValue: site.phoneE164 },
                ].map(({ key, icon: Icon, label, href, copyValue }) => (
                  <div key={key} className="flex items-center gap-2 rounded-xl border border-border bg-background/60 p-2 pl-4">
                    <Icon className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                    <a href={href} className="flex-1 truncate text-sm hover:text-primary">
                      {label}
                    </a>
                    <button
                      onClick={() => copy(key, copyValue)}
                      className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                      aria-label={`Copy ${key}`}
                    >
                      {copied === key ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="hidden min-[400px]:inline">{copied === key ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { href: site.linkedin, icon: Linkedin, label: "LinkedIn" },
                  { href: site.github, icon: Github, label: "GitHub" },
                  { href: site.resume, icon: FileText, label: "Resume PDF" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" /> {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: message composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.open(whatsappLink(composed()), "_blank", "noopener,noreferrer")
              }}
              className="min-w-0 rounded-2xl border border-border bg-background/70 p-4 sm:p-6"
            >
              <p className="font-semibold">Write a quick message</p>
              <p className="mt-1 text-sm text-muted-foreground">
                It opens in your WhatsApp or email app, ready to send. Nothing is stored on this site.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs text-muted-foreground">Your name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/60"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs text-muted-foreground">Company (optional)</span>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme AI"
                    className="w-full rounded-lg border border-border bg-white/[0.03] px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/60"
                  />
                </label>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {presets.map((p) => (
                  <button
                    type="button"
                    key={p.label}
                    onClick={() => setMessage(p.text)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      message === p.text
                        ? "border-primary/60 bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <label className="mt-3 block">
                <span className="sr-only">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Hi Nayan, I'd like to talk about…"
                  className="w-full resize-none rounded-lg border border-border bg-white/[0.03] px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/50 focus:border-primary/60"
                />
              </label>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 font-semibold text-[#06290f] transition-opacity hover:opacity-90"
                >
                  <FaWhatsapp className="h-4 w-4" /> Send on WhatsApp
                </button>
                <a
                  href={mailtoLink(subject, composed())}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 font-medium transition-colors hover:border-white/25"
                >
                  <Send className="h-4 w-4" /> Send by email
                </a>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
