"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import type { Project } from "@/lib/projects"

const CYCLE_MS = 2600

/**
 * A drawn phone that crossfades through a project's screenshots while the project is on stage.
 *
 * The screen keeps the screenshots' own 600 x 1299 ratio, so they are never cropped. Projects without
 * screenshots get a launch screen with their name instead. Only that launch screen gets a drawn island:
 * screenshots bring their own status bar or frame, and an island would cover their content.
 */
export function DeviceFrame({ project, className = "" }: { project: Project; className?: string }) {
  const [shot, setShot] = useState(0)
  const count = project.screenshots.length

  useEffect(() => {
    setShot(0)
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setShot((index) => (index + 1) % count), CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [project.slug, count])

  return (
    <div className={`relative rounded-[2.75rem] bg-[#0b0b0b] p-[9px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/15 ${className}`}>
      <div className="relative aspect-[600/1299] overflow-hidden rounded-[2.2rem] bg-card">
        {count > 0 ? (
          project.screenshots.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="240px"
              className={`object-cover object-top transition-opacity duration-700 ${index === shot ? "opacity-100" : "opacity-0"}`}
            />
          ))
        ) : (
          <div key={project.slug} className="rise dot-card grid h-full place-content-center gap-3 px-5 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-foreground font-display text-2xl font-bold text-background">
              {project.name.charAt(0)}
            </span>
            <span className="display-sm">{project.name.replace(/\s*\(.*\)$/, "")}</span>
            <span className="label-mono text-muted-foreground">{project.sector}</span>
          </div>
        )}
        {count === 0 && <span aria-hidden className="absolute left-1/2 top-2.5 h-6 w-[34%] -translate-x-1/2 rounded-full bg-[#0b0b0b]" />}
      </div>
    </div>
  )
}
