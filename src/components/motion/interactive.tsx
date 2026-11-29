"use client"

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"

const reduceQuery = "(prefers-reduced-motion: reduce)"

function canHover(event: PointerEvent) {
  return event.pointerType === "mouse" && !window.matchMedia(reduceQuery).matches
}

/** Tilts its content toward the cursor in 3D and tracks a soft highlight. Mouse only. */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node || !canHover(event)) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    node.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg)`
    node.style.setProperty("--mx", `${x * 100}%`)
    node.style.setProperty("--my", `${y * 100}%`)
  }

  const onPointerLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={`tilt ${className}`}>
      {children}
    </div>
  )
}

/** Pulls its content a few pixels toward the cursor. Mouse only. */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!node || !canHover(event)) return
    const rect = node.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    node.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`
  }

  const onPointerLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <span ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className="magnetic inline-block">
      {children}
    </span>
  )
}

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
