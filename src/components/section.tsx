import type { ReactNode } from "react"
import { Reveal } from "@/components/motion"

type SectionProps = {
  id: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
  className?: string
}

/** Page section: a full-width rule, the display heading and an optional intro, then the content. */
export function Section({ id, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`border-t border-border py-14 sm:py-20 ${className}`}>
      <Reveal>
        <h2 id={`${id}-title`} className="display-lg max-w-4xl text-balance">{title}</h2>
        {intro ? <p className="lead mt-5 max-w-[60ch]">{intro}</p> : null}
      </Reveal>
      {children ? <Reveal className="mt-10 sm:mt-12" delay={0.1}>{children}</Reveal> : null}
    </section>
  )
}
