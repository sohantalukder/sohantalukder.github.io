"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { DeviceFrame } from "@/components/device-frame"
import { projectPath, projectPlatforms, projects } from "@/lib/projects"

const pad = (index: number) => String(index + 1).padStart(2, "0")

/**
 * Project index: a numbered rail, the project rows, and a phone that plays the active project's screens.
 * The active row is the visible one whose centre sits closest to the middle of the viewport.
 */
export function ProjectsSection() {
  const [active, setActive] = useState(0)
  const rows = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const visible = new Set<HTMLElement>()
    const pick = () => {
      let best = -1
      let bestDistance = Infinity
      visible.forEach((row) => {
        const rect = row.getBoundingClientRect()
        const distance = Math.abs(rect.top + rect.height / 2 - innerHeight / 2)
        if (distance < bestDistance) {
          bestDistance = distance
          best = Number(row.dataset.index)
        }
      })
      if (best !== -1) setActive(best)
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target as HTMLElement) : visible.delete(entry.target as HTMLElement)))
        pick()
      },
      { rootMargin: "-30% 0px -30% 0px" }
    )
    rows.current.forEach((row) => row && observer.observe(row))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid gap-10 lg:grid-cols-[6rem_minmax(0,1fr)_14rem] lg:gap-14">
      <nav aria-label="Project index" className="hidden lg:block">
        <div className="sticky top-[38vh]">
          <p className="label-mono text-muted-foreground">Index</p>
          <ol className="mt-6 space-y-1 border-l border-border">
            {projects.map((project, index) => (
              <li key={project.slug}>
                <a
                  href={`#${project.slug}`}
                  aria-current={index === active ? "true" : undefined}
                  className="-ml-px flex min-h-7 items-center border-l border-transparent pl-4 font-mono text-[0.7rem] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:border-foreground aria-[current=true]:font-bold aria-[current=true]:text-foreground"
                >
                  {pad(index)}
                  <span className="sr-only">: {project.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <ol className="border-t border-border">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            id={project.slug}
            ref={(node) => {
              rows.current[index] = node
            }}
            data-index={index}
            className="group grid scroll-mt-40 gap-6 border-b border-border py-12 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-10 lg:block lg:py-16"
          >
            <DeviceFrame project={project} className="mx-auto w-48 self-start sm:mx-0 sm:w-32 lg:hidden" />
            <div className="min-w-0">
              <p className="label-mono flex flex-wrap gap-x-3 gap-y-1 text-muted-foreground">
                <span className="font-bold text-foreground">{pad(index)}</span>
                <span>{project.sector}</span>
                <span aria-hidden>·</span>
                <span>{projectPlatforms(project)}</span>
              </p>
              <h2 className={`display-md mt-3 transition-colors duration-300 ${index === active ? "lg:text-foreground" : "lg:text-muted-foreground"}`}>
                <Link href={projectPath(project)} data-cursor="Open case" className="hover:text-foreground">{project.name}</Link>
              </h2>
              <p className="lead mt-3 max-w-[60ch]">{project.summary}</p>
              <p className="mt-4 max-w-[60ch] text-[0.95rem] leading-relaxed">
                <span className="font-medium">Result: </span>
                <span className="text-muted-foreground">{project.caseStudy.result}</span>
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {project.stack[0].items.slice(0, 3).map((item) => (
                    <li key={item} className="pill">{item}</li>
                  ))}
                </ul>
                <Link href={projectPath(project)} className="link-mono">
                  View case<span className="sr-only">: {project.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <aside aria-hidden className="hidden lg:block">
        <div className="sticky top-[22vh]">
          <DeviceFrame project={projects[active]} className="w-full" />
          <p className="mt-5 flex items-baseline justify-between font-mono text-xs uppercase tracking-[0.12em]">
            <span className="font-bold">{projects[active].name.replace(/\s*\(.*\)$/, "")}</span>
            <span className="text-muted-foreground">{pad(active)} / {pad(projects.length - 1)}</span>
          </p>
        </div>
      </aside>
    </div>
  )
}
