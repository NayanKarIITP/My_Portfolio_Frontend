import { PixelGutters } from "@/components/pixel-gutters"

/** Page container: wide on desktop (1440px max), with padding that grows with the screen. */
export const CONTAINER = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-16 min-[1800px]:max-w-[100rem]"

/** Bordered panel with a blocky offset shadow, used for cards across the site. */
export const PANEL =
  "border border-[#8fa3c4]/30 bg-[#0a0f1c]/85 shadow-[6px_6px_0_0_rgba(30,110,230,0.38)] backdrop-blur-[2px]"

/** Full-width section: pixel clouds in the background, a title row, then content in the page container. */
export function Section({
  id,
  title,
  intro,
  seed = 1,
  children,
}: {
  id: string
  title: string
  intro?: React.ReactNode
  seed?: number
  children: React.ReactNode
}) {
  return (
    <section id={id} className="relative isolate py-14 sm:py-16 lg:py-20">
      <PixelGutters seed={seed} />
      <div className={CONTAINER}>
        <header className="mb-10 flex flex-col gap-3 border-b border-border pb-5 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="flex items-end gap-4 font-serif text-4xl font-medium tracking-tight lg:text-5xl">
            <PixelMark />
            {title}
          </h2>
          {intro && <p className="max-w-xl text-muted-foreground lg:text-right">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

/** Three stepped squares, a small pixel mark beside each section title. */
function PixelMark() {
  return (
    <span aria-hidden className="mb-2 grid grid-cols-2 gap-[3px]">
      <span className="h-2 w-2" />
      <span className="h-2 w-2 bg-primary" />
      <span className="h-2 w-2 bg-[#1f6fe0]" />
      <span className="h-2 w-2 bg-[#0f3f8f]" />
    </span>
  )
}

/** A panel with a title bar, like a small window. */
export function Window({
  title,
  children,
  className = "",
  bodyClassName = "p-5 sm:p-6",
}: {
  title: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <div className={`${PANEL} ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[#8fa3c4]/30 px-4 py-2.5">
        <span className="label truncate !text-foreground">■ {title}</span>
        <span className="flex flex-shrink-0 gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 border border-[#8fa3c4]/60" />
          <span className="h-2.5 w-2.5 border border-[#8fa3c4]/60" />
          <span className="h-2.5 w-2.5 bg-primary" />
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}

/** Tech list in muted text, separated by dots, instead of a row of pills. */
export function StackLine({ items }: { items: string[] }) {
  return <p className="mt-3 text-sm text-muted-foreground">{items.join(" · ")}</p>
}
