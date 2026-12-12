// Single source of truth for contact details and profile links.

// The resume lives in Google Drive. Replacing the file in Drive (Manage versions → Upload new version)
// keeps this ID, so the site always serves the latest resume without a redeploy.
const RESUME_DRIVE_ID = "1IhZRNERaTbhBOXn9wIP1J5dnm-Oy12fh"

export const site = {
  name: "Nayan Kar",
  role: "AI & Backend Engineer",
  email: "nayan101kar@gmail.com",
  phoneDisplay: "+91 98322 54860",
  phoneE164: "+919832254860",
  whatsappNumber: "919832254860", // country code + number, no "+" or spaces (wa.me format)
  location: "Bengaluru, India",
  resume: `https://drive.google.com/file/d/${RESUME_DRIVE_ID}/view`,
  resumeDownload: `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`,
  github: "https://github.com/NayanKarIITP",
  linkedin: "https://www.linkedin.com/in/nayan-kar-8221392a8",
  leetcode: "https://leetcode.com/u/NayanKar_CS/",
}

export const DEFAULT_WA_MESSAGE = "Hi Nayan, I saw your portfolio and would like to talk about a role."

/** Opens a WhatsApp chat with Nayan (app on phones, WhatsApp Web on desktop), with the message prefilled. */
export function whatsappLink(message: string = DEFAULT_WA_MESSAGE) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject: string, body = "") {
  const params = new URLSearchParams({ subject, body })
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${site.email}?${params.toString().replace(/\+/g, "%20")}`
}
