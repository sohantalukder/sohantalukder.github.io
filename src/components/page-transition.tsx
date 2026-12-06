"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const COVER_MS = 420
const REVEAL_MS = 380

const titles: Record<string, string> = {
  "/": "Home",
  "/projects/": "Projects",
  "/about/": "About",
  "/writing/": "Writing",
  "/contact/": "Contact",
}

/** Page name for the launch screen; case studies read as "Case study". */
function titleFor(path: string) {
  return titles[path] ?? (path.startsWith("/projects/") ? "Case study" : "")
}

/**
 * App-launch page transition: clicking an internal link grows a screen out of the link's own box
 * (like an iOS app opening from its icon), navigates once it fills the viewport, then fades the new page in.
 *
 * Plain links keep working without JS; reduced-motion visitors navigate instantly.
 */
export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const overlay = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState("")
  const pending = useRef(false)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]")
      if (!link || link.target || link.hasAttribute("download")) return
      const url = new URL(link.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const node = overlay.current
      if (!node) return

      event.preventDefault()
      const box = link.getBoundingClientRect()
      const radius = Math.min(28, box.height / 2)
      node.style.setProperty("--from", `inset(${box.top}px ${innerWidth - box.right}px ${innerHeight - box.bottom}px ${box.left}px round ${radius}px)`)
      setLabel(titleFor(url.pathname))
      node.dataset.state = "cover"
      pending.current = true
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS)
      window.setTimeout(() => {
        if (!pending.current) return
        pending.current = false
        delete node.dataset.state
      }, 4000)
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [router])

  useEffect(() => {
    const node = overlay.current
    if (!node || !pending.current) return
    pending.current = false
    window.scrollTo({ top: 0, behavior: "instant" })
    node.dataset.state = "reveal"
    const timer = window.setTimeout(() => delete node.dataset.state, REVEAL_MS)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return (
    <div ref={overlay} aria-hidden className="page-launch">
      <span className="display-xl">{label}</span>
    </div>
  )
}
