"use client"

import { useEffect, useState } from "react"
import { FaWhatsapp } from "react-icons/fa"
import { whatsappLink } from "@/lib/site"

/** Floating WhatsApp button, shown once the visitor scrolls past the intro. */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Nayan on WhatsApp"
      title="Message me on WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg shadow-black/15 transition-all duration-300 hover:bg-[#178a45] sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  )
}
