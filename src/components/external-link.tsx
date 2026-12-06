import { ArrowUpRight } from "lucide-react"

/** Mono caps link that opens in a new tab. */
export function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-mono">
      {children}
      <ArrowUpRight className="link-arrow h-3.5 w-3.5" aria-hidden />
    </a>
  )
}
