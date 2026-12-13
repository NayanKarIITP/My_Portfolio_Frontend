"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PANEL, Section, Window } from "@/components/section-heading";
import { PixelSky } from "@/components/pixel-sky";
import { profiles } from "@/components/profile-links";
import { mailtoLink, site, whatsappLink } from "@/lib/site";

// No backend: messages are composed here and sent from the visitor's own WhatsApp or email app.

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard blocked; the text is still visible to select */
        }
      }}
      aria-label={`Copy ${label}`}
      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-primary" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

const inputCls =
  "w-full rounded-sm border border-input bg-[#05070d]/70 px-3 py-2.5 text-[0.95rem] outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const composed = () => {
    const who = [name.trim(), company.trim() && `from ${company.trim()}`]
      .filter(Boolean)
      .join(" ");
    const intro = who ? `Hi Nayan, this is ${who}.` : "Hi Nayan,";
    const body =
      message.trim() ||
      "I saw your portfolio and would like to talk about a role.";
    return `${intro}\n\n${body}`;
  };
  const subject = company.trim()
    ? `Opportunity at ${company.trim()}`
    : "Getting in touch";

  return (
    <Section id="contact" title="Contact" seed={53}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <Window title="Reach me" bodyClassName="">
          <div className="relative h-40 overflow-hidden border-b border-[#8fa3c4]/30 sm:h-48">
            <PixelSky />
          </div>
          <div className="p-5 sm:p-8">
            <p className="max-w-xl leading-relaxed">
              WhatsApp is the quickest way to reach me. The button below opens a
              chat with me on your phone, or on WhatsApp Web if you&apos;re on a
              computer. Email works too.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#1fa855] px-4 py-2.5 font-medium text-white transition-colors hover:bg-[#178a45]"
              >
                <FaWhatsapp className="h-5 w-5" /> Message me on WhatsApp
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center rounded-md border border-foreground/80 px-4 py-2.5 font-medium transition-colors hover:bg-foreground hover:text-background"
              >
                Send an email
              </a>
            </div>

            <dl className="mt-6 space-y-1.5 text-[0.95rem]">
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-16 text-muted-foreground">Email</dt>
                <dd className="flex items-center gap-2">
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                  <CopyButton value={site.email} label="email" />
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-x-3">
                <dt className="w-16 text-muted-foreground">Phone</dt>
                <dd className="flex items-center gap-2">
                  <a href={`tel:${site.phoneE164}`} className="link">
                    {site.phoneDisplay}
                  </a>
                  <CopyButton value={site.phoneE164} label="phone number" />
                </dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-[#8fa3c4]/25 pt-5">
              <p className="label">Find me online</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {profiles.map(({ label, handle, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-sm border border-input px-3 py-2.5 transition-colors hover:border-primary hover:bg-primary/10"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-primary" />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">{label}</span>
                        <span className="block truncate text-xs text-muted-foreground">{handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Window>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            window.open(
              whatsappLink(composed()),
              "_blank",
              "noopener,noreferrer",
            );
          }}
          className={`p-5 sm:p-8 ${PANEL}`}
        >
          <h3 className="font-serif text-2xl font-medium">Leave a note</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            This opens your WhatsApp or email with the message filled in.
            Nothing is stored on this site.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block text-muted-foreground">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputCls}
                autoComplete="name"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block text-muted-foreground">
                Company (optional)
              </span>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className={inputCls}
                autoComplete="organization"
              />
            </label>
          </div>
          <label className="mt-3 block text-sm">
            <span className="mb-1 block text-muted-foreground">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className={`${inputCls} resize-y`}
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#1fa855] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#178a45]"
            >
              <FaWhatsapp className="h-4 w-4" /> Send on WhatsApp
            </button>
            <a
              href={mailtoLink(subject, composed())}
              className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium transition-colors hover:border-foreground/60"
            >
              Send by email
            </a>
          </div>
        </form>
      </div>
    </Section>
  );
}
