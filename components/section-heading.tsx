/** A page section: title in a narrow left column on desktop, content on the right (CV-style). */
export function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="border-t border-border py-14 sm:py-16">
      <div className="grid gap-6 md:grid-cols-[11rem_1fr] md:gap-10">
        <h2 className="font-serif text-3xl font-medium tracking-tight md:text-[2rem]">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

/** Comma-separated tech list in muted text, instead of a row of pills. */
export function StackLine({ items }: { items: string[] }) {
  return <p className="mt-3 text-sm text-muted-foreground">{items.join(" · ")}</p>
}
