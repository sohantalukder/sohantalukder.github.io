"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * Rises its content in the first time it scrolls into view.
 *
 * The HTML ships visible; the hidden start state only applies once the inline
 * script in layout.tsx has marked `<html class="js">`, so crawlers, no-JS visitors
 * and failed hydration still see everything.
 */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    document.documentElement.classList.add("reveal-ready")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        node.dataset.revealed = "true"
        observer.disconnect()
      },
      { rootMargin: "0px 0px -12% 0px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  )
}
