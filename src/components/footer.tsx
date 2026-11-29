import { ArrowUp, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import { siteConfig } from "@/lib/site-config"
import { CurrentYear } from "@/components/current-year"

function MediumIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden>
      <path fill="currentColor" d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  )
}

const footerLinks = [
  { href: siteConfig.social.github, label: "GitHub", icon: Github },
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: siteConfig.social.medium, label: "Medium", icon: MediumIcon },
  { href: `mailto:${siteConfig.email}`, label: "Email", icon: Mail },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border pb-7 pt-16">
      <div aria-hidden className="ember-glow pointer-events-none absolute -inset-x-[10%] -bottom-1/2 -z-10 h-full opacity-60" />
      <p aria-hidden className="mx-auto mb-12 max-w-7xl select-none px-4 font-pixel text-[clamp(2.5rem,10vw,9rem)] leading-[0.85] text-brand/90 sm:px-6 lg:px-8">
        SOHAN<br />TALUKDER
      </p>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:items-center sm:gap-4">
          <p>© <CurrentYear /> Md. Sohan Talukder Akash.</p>
          <Link href={`mailto:${siteConfig.email}`} className="transition-colors duration-200 hover:text-brand focus-visible:text-brand">{siteConfig.email}</Link>
        </div>

        <div className="flex items-center justify-between gap-5 md:justify-end">
          <div className="-ml-3 flex items-center gap-1">
            {footerLinks.map(({ href, label, icon: Icon }) => (
              <Link key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={label} className="inline-flex size-11 items-center justify-center text-muted-foreground transition-colors duration-200 hover:text-brand focus-visible:text-brand">
                <Icon className="h-4 w-4" aria-hidden />
              </Link>
            ))}
          </div>

          <a href="#top" className="ember-link min-h-11 text-xs">
            Back to top
            <ArrowUp className="ember-arrow h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
