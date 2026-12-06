"use client"

import { useEffect, useRef } from "react"

/**
 * Small dotted ring that trails a mouse pointer and grows with a label over `[data-cursor]` targets.
 *
 * Decorative only: the native cursor stays, and touch or reduced-motion visitors never see it.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ring = ref.current
    if (!ring || window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      ring.dataset.visible = "true"
      const label = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor
      if (label) ring.dataset.label = label
      else delete ring.dataset.label
    }
    const onLeave = () => (ring.dataset.visible = "false")

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return <div ref={ref} aria-hidden className="cursor-ring" />
}
