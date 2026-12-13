import { PixelRidge } from "@/components/pixel-gutters"
import { CONTAINER } from "@/components/section-heading"
import { ProfileIcons } from "@/components/profile-links"
import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="relative mt-8">
      <div className="h-28 sm:h-36" aria-hidden>
        <PixelRidge seed={67} />
      </div>
      <div className="bg-[#080d1a]">
        <div
          className={`flex flex-col gap-2 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between ${CONTAINER}`}
        >
          <p>
            {site.name}, {site.location}
          </p>
          <ProfileIcons />
          <p>Last updated December 2026</p>
        </div>
      </div>
    </footer>
  )
}
