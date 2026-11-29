"use client"

import { useAnimeScope } from "@/components/motion"
import { onScroll, type Scope } from "animejs"
import { useCallback, type MouseEvent } from "react"

const storySteps = [
  { label: "Distill", phrase: "distilling complex journeys into effortless mobile moments." },
  { label: "Protect", phrase: "engineering quiet confidence into every financial interaction." },
  { label: "Systemize", phrase: "turning repeated decisions into systems that scale." },
  { label: "Share", phrase: "releasing hard-won patterns as tools others can reuse." },
]

const pad = (index: number) => String(index + 1).padStart(2, "0")

function setActive(root: HTMLElement, activeIndex: number) {
  root.querySelectorAll<HTMLElement>("[data-step]").forEach((node) => {
    node.dataset.active = String(Number(node.dataset.step) === activeIndex)
  })
}

/** Scrolls so the given step sits in the middle of its slice of the pinned range. */
function scrollToStep(event: MouseEvent<HTMLButtonElement>, index: number) {
  const shell = event.currentTarget.closest<HTMLElement>(".story-shell")
  if (!shell) return
  const range = shell.offsetHeight - window.innerHeight
  const top = shell.getBoundingClientRect().top + window.scrollY + ((index + 0.5) / storySteps.length) * range
  window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}

export function ScrollStorySection() {
  const setupStory = useCallback((scope: Scope, root: HTMLElement) => {
    if (scope.matches.reduceMotion) return
    let activeIndex = 0

    onScroll({
      target: root,
      enter: "start start",
      leave: "end end",
      onUpdate: (observer) => {
        root.style.setProperty("--story-progress", String(observer.progress))
        const nextIndex = Math.min(storySteps.length - 1, Math.floor(observer.progress * storySteps.length))
        if (nextIndex === activeIndex) return
        activeIndex = nextIndex
        setActive(root, activeIndex)
      },
    })
  }, [])

  const sectionRef = useAnimeScope<HTMLElement>(setupStory)

  return (
    <section ref={sectionRef} id="process" aria-labelledby="process-title" className="counted story-shell border-t border-border">
      <div className="story-stage flex flex-col">
        <div className="story-desktop mx-auto hidden w-full max-w-7xl flex-1 grid-cols-12 items-center gap-8 px-6 md:grid lg:px-8">
          <div className="col-span-3 self-stretch py-24">
            <p className="text-sm font-medium tabular-nums" aria-hidden>
              <span className="section-index font-pixel text-base text-brand" />
              <span className="ml-3">How I build</span>
            </p>
            <ol className="mt-12 space-y-1" aria-label="Jump to step">
              {storySteps.map((step, index) => (
                <li key={step.label}>
                  <button
                    type="button"
                    data-step={index}
                    data-active={String(index === 0)}
                    onClick={(event) => scrollToStep(event, index)}
                    className="story-step flex min-h-11 w-full items-center gap-4 text-left text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="story-step-bar h-px w-10 bg-muted-foreground" aria-hidden />
                    <span className="tabular-nums">{pad(index)}</span>
                    {step.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="col-span-9" aria-hidden>
            <div className="grid font-pixel text-[clamp(6rem,14vw,12rem)] leading-none text-brand">
              {storySteps.map((step, index) => (
                <span key={step.label} className="story-numeral" data-step={index} data-active={String(index === 0)}>
                  {pad(index)}
                </span>
              ))}
            </div>
            <p className="mt-8 text-xl text-muted-foreground">I build by</p>
            <div className="mt-3 grid max-w-4xl text-5xl font-medium italic leading-[1] tracking-[-0.045em] text-balance lg:text-6xl">
              {storySteps.map((step, index) => (
                <p key={step.label} className="story-phrase" data-step={index} data-active={String(index === 0)}>
                  {step.phrase}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden h-px bg-border md:block" aria-hidden>
          <div className="story-progress h-px bg-gradient-to-r from-ember to-rose" />
        </div>

        <div className="story-mobile mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 md:sr-only">
          <div>
            <p className="text-sm font-medium tabular-nums">
              <span className="section-index font-pixel text-base text-brand" />
              <span className="ml-3">How I build</span>
            </p>
            <h2 id="process-title" className="mt-6 text-4xl font-medium italic leading-[1] tracking-[-0.045em]">
              Four moves behind every product.
            </h2>
          </div>
          <ol className="border-b border-border">
            {storySteps.map((step, index) => (
              <li key={step.label} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-border py-5">
                <span className="text-sm font-medium tabular-nums text-brand">{pad(index)}</span>
                <span>
                  <span className="block text-sm font-medium text-muted-foreground">{step.label}</span>
                  <span className="mt-1 block text-lg font-medium leading-snug">I build by {step.phrase}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
