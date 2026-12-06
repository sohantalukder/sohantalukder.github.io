"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Download, Github, Linkedin, Mail } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LocalTime } from "@/components/local-time"
import { CurrentYear } from "@/components/current-year"
import { MediumIcon } from "@/components/medium-icon"
import { siteConfig } from "@/lib/site-config"

const pages = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects/" },
  { name: "About", href: "/about/" },
  { name: "Writing", href: "/writing/" },
  { name: "Contact", href: "/contact/" },
]

const socials = [
  { label: "GitHub", href: siteConfig.social.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: Linkedin },
  { label: "Medium", href: siteConfig.social.medium, icon: MediumIcon },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
]

/** Index into `pages` for a path; case-study pages count as Projects, unknown paths as Home. */
function pageIndex(pathname: string) {
  const path = pathname.replace(/\/$/, "")
  const index = pages.findIndex(({ href }) => {
    const base = href.replace(/\/$/, "")
    return base !== "" && (path === base || path.startsWith(`${base}/`))
  })
  return index === -1 ? 0 : index
}

const pad = (index: number) => String(index + 1)

/**
 * The fixed site frame: logo top-left, contact and local time in a corner, and the menu pill.
 *
 * On the home page the pill sits top-right and opens downward, leaving the left half to the hero panel;
 * elsewhere it sits bottom-right and opens upward. While open, everything else is inert.
 */
export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const islandRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const isHome = pathname === "/"
  const current = pageIndex(pathname)

  useEffect(() => setIsOpen(false), [pathname])

  useEffect(() => {
    const island = islandRef.current
    if (!isOpen || !island) return
    island.querySelector<HTMLElement>("#site-menu a")?.focus()
    const background = [...document.body.children].filter((node): node is HTMLElement => node instanceof HTMLElement && !node.contains(island))
    background.forEach((node) => (node.inert = true))
    document.documentElement.style.overflow = "hidden"
    const toggle = toggleRef.current

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    const onPointer = (event: PointerEvent) => {
      if (!island.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      background.forEach((node) => (node.inert = false))
      document.documentElement.style.overflow = ""
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
      toggle?.focus({ preventScroll: true })
    }
  }, [isOpen])

  return (
    <>
      {isHome ? null : (
        <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-background via-background/85 to-transparent lg:h-40" />
      )}
      {isHome ? null : (
        <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-20 hidden h-40 bg-gradient-to-b from-background via-background/85 to-transparent lg:block" />
      )}

      <Link href="/" className="fixed left-5 top-5 z-40 flex min-h-11 items-center font-mono text-lg font-bold tracking-tight sm:left-10 sm:top-6">
        sohan.dev
      </Link>

      <footer className={`fixed z-40 hidden space-y-5 font-mono text-[0.95rem] leading-relaxed lg:block ${isHome ? "bottom-8 right-10 text-right" : "bottom-8 left-10"}`}>
        <p>
          <span className="block text-muted-foreground">Say hello</span>
          <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-muted-foreground">{siteConfig.email}</a>
        </p>
        {isHome ? null : (
          <p>
            <span className="block text-muted-foreground">Local time</span>
            <LocalTime />
          </p>
        )}
      </footer>

      <nav
        ref={islandRef}
        aria-label="Site"
        className={`fixed inset-x-4 z-50 flex overflow-hidden rounded-xl border border-border bg-card/85 backdrop-blur-xl sm:inset-x-auto sm:right-10 sm:w-[20rem] ${
          isHome ? "bottom-4 flex-col-reverse sm:bottom-auto sm:top-6 sm:flex-col" : "bottom-4 flex-col-reverse sm:bottom-8"
        }`}
      >
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          className={`flex h-14 w-full shrink-0 items-center gap-4 pl-5 pr-2 text-left ${isOpen ? (isHome ? "border-t border-border sm:border-b sm:border-t-0" : "border-t border-border") : ""}`}
        >
          <span className="font-mono text-xs text-faint" suppressHydrationWarning>[{pad(current)}]</span>
          <span className="font-mono text-base font-bold uppercase tracking-[0.12em]" suppressHydrationWarning>{pages[current].name}</span>
          <span className="sr-only">menu</span>
          <span aria-hidden className="ml-auto grid size-10 place-items-center rounded-md bg-foreground text-background">
            <span className={`grid grid-cols-2 gap-[3px] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
              <span className="size-[5px] rounded-full bg-current" />
              <span className="size-[5px] rounded-full bg-current" />
              <span className="size-[5px] rounded-full bg-current" />
              <span className="size-[5px] rounded-full bg-current" />
            </span>
          </span>
        </button>

        <div id="site-menu" hidden={!isOpen} className="animate-in fade-in duration-300">
          <div className="max-h-[70svh] overflow-y-auto px-5 pb-2 pt-5">
            <p className="font-mono text-lg font-bold">Menu</p>
            <p className="label-mono mt-1 text-muted-foreground">Navigation</p>
            <ul className="mt-5 space-y-1.5 border-t border-border pt-5">
              {pages.map((page, index) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={index === current ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className="group flex min-h-14 items-center gap-4 rounded-md border border-border bg-background/40 px-4 transition-colors hover:bg-accent aria-[current=page]:bg-accent"
                  >
                    <span className="font-mono text-xs text-faint">[{pad(index)}]</span>
                    <span className="font-mono text-base font-bold uppercase tracking-[0.12em]">{page.name}</span>
                    <span aria-hidden className="ml-auto size-1.5 rounded-full bg-faint transition-colors group-hover:bg-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-4 gap-1.5 border-t border-border pt-4">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="flex h-11 items-center justify-center rounded-md border border-border transition-colors hover:bg-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <a href="/sohan-talukder-cv.pdf" download="Sohan_Talukder_CV.pdf" className="link-mono">
                <Download className="h-3.5 w-3.5" aria-hidden />
                Download CV
              </a>
              <ThemeToggle />
            </div>
            <p className="label-mono pb-2 text-faint">© <CurrentYear /> {siteConfig.primaryName}</p>
          </div>
        </div>
      </nav>
    </>
  )
}
