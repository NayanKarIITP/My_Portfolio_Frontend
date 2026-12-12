import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="mx-auto max-w-[60rem] px-5 sm:px-8">
      <div className="flex flex-col gap-2 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          {site.name}, {site.location}
        </p>
        <p>Last updated December 2026</p>
      </div>
    </footer>
  )
}
