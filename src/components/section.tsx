import type { ReactNode } from "react"
import { Reveal } from "@/components/motion"

type SectionProps = {
  id: string
  label: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}

/** Page section: auto-numbered pixel index (CSS counter, page order) and label on the left, italic title and content on the right nine columns. */
export function Section({ id, label, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`counted relative isolate overflow-x-clip py-20 sm:py-28 ${className}`}>
      <div aria-hidden className="section-glow ember-glow pointer-events-none absolute top-1/4 -z-10 h-[60%] w-[70%] opacity-25" />
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-3">
          <p className="flex items-center gap-3 text-sm font-medium">
            <span className="section-index font-pixel text-base text-brand" />
            <span className="h-px w-8 bg-border" aria-hidden />
            <span>{label}</span>
          </p>
        </Reveal>
        <div className="min-w-0 lg:col-span-9">
          <Reveal>
            <h2 id={`${id}-title`} className="max-w-4xl text-4xl font-medium italic leading-[1] tracking-[-0.045em] text-balance sm:text-6xl">
              {title}
            </h2>
            {intro ? <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
          </Reveal>
          <Reveal className="mt-12 sm:mt-16" delay={0.1}>{children}</Reveal>
        </div>
      </div>
    </section>
  )
}
