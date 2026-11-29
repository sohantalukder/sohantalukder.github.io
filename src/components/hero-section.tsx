"use client"

import { easeSmooth, Magnetic } from "@/components/motion"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"
import { ArrowDown, Download } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion"
import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { HeroLight } from "@/components/hero-light"

const roles = [
  { label: "Mobile Engineer", indent: "" },
  { label: "React Native & Flutter", indent: "sm:pl-24" },
  { label: "Open-source Builder", indent: "" },
]

const elsewhere = [
  { label: "GitHub", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Medium", href: siteConfig.social.medium },
]

const facts = [
  { label: "Currently", value: "Software Engineer at Selise Digital Platforms" },
  { label: "Focus", value: "React Native, Flutter, TypeScript" },
  { label: "Open source", value: "3 published npm packages" },
]

/** Rack focus, part 1: the name assembles sharp while the portrait is still soft. */
const letter: Variants = {
  hidden: { opacity: 0, y: "35%" },
  shown: { opacity: 1, y: "0%", transition: { duration: 0.7, ease: easeSmooth } },
}

/** Rack focus, part 3: once the face is sharp, the name falls out of focus behind it. */
const nameFocus = (delay: number): Variants => ({
  hidden: { filter: "blur(0px)" },
  shown: {
    filter: "blur(3px)",
    transition: { staggerChildren: 0.05, delayChildren: delay, filter: { delay: 1.15, duration: 1.4, ease: easeSmooth } },
  },
})

const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeSmooth } },
}

function PixelWord({ word, delay, className }: { word: string; delay: number; className: string }) {
  return (
    <motion.span
      className={`pixel-name absolute flex whitespace-nowrap ${className}`}
      variants={nameFocus(delay)}
    >
      {[...word].map((char, index) => (
        <motion.span key={index} variants={letter} className="inline-block">
          {char}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end start"] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, -260])
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, 260])
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35])
  const parallax = !reduceMotion
  const [showLight, setShowLight] = useState(false)
  const [lightReady, setLightReady] = useState(false)
  const onLightReady = useCallback(() => setLightReady(true), [])

  useEffect(() => {
    setShowLight(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  return (
    <section id="home" aria-labelledby="home-title">
      <motion.div
        ref={stage}
        className="hero-intro relative isolate h-[100svh] min-h-[620px] overflow-hidden"
        onPointerMove={(event) => {
          if (reduceMotion || event.pointerType !== "mouse") return
          const node = event.currentTarget
          node.style.setProperty("--px", String(event.clientX / window.innerWidth - 0.5))
          node.style.setProperty("--py", String(event.clientY / window.innerHeight - 0.5))
        }}
        initial={reduceMotion ? false : "hidden"}
        animate="shown"
      >
        <h1 id="home-title" className="sr-only">
          {siteConfig.primaryName}: Software Engineer and Mobile Developer
        </h1>

        <motion.div aria-hidden className="absolute inset-0" style={parallax ? { opacity: glowOpacity } : undefined}>
          <motion.div
            className={`ember-glow absolute -inset-x-[15%] -bottom-[20%] h-[85%] transition-opacity duration-[1600ms] ${lightReady ? "opacity-0" : ""}`}
            variants={{ hidden: { scale: 0.9 }, shown: { scale: 1, transition: { duration: 1.6, ease: easeSmooth } } }}
          />
          {showLight ? (
            <div className={`absolute inset-0 transition-opacity duration-[1600ms] ${lightReady ? "opacity-100" : "opacity-0"}`}>
              <HeroLight onReady={onLightReady} />
            </div>
          ) : null}
        </motion.div>

        <div className="hero-depth absolute inset-0 max-sm:z-[2] [--depth:14px]">
          <motion.figure
            className="absolute left-1/2 top-[max(25%,13rem)] aspect-[768/1035] h-[92%] -translate-x-1/2 sm:top-[3%] sm:h-[122%]"
            style={parallax ? { y: portraitY } : undefined}
            variants={{
              hidden: { y: 60, scale: 1.05, filter: "blur(18px)" },
              shown: {
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: { duration: 1.6, delay: 0.35, ease: easeSmooth },
                transitionEnd: { filter: "none" },
              },
            }}
          >
            <Image
              src={siteConfig.images.portrait}
              alt={`${siteConfig.primaryName}, Software Engineer and Mobile Developer`}
              fill
              priority
              sizes="(max-width: 640px) 95vw, 820px"
              className="object-contain object-top"
            />
          </motion.figure>
        </div>

        <div aria-hidden className="hero-haze absolute inset-x-0 bottom-0 h-[62%] max-sm:z-[3]" />

        <div aria-hidden className="hero-depth absolute inset-0 text-[clamp(3.6rem,12vw,13rem)] max-sm:z-[1] [--depth:-26px]">
          <motion.div className="absolute inset-0" style={parallax ? { x: firstNameX } : undefined}>
            <PixelWord word="SOHAN" delay={0.1} className="left-[3%] top-[max(21%,10.5rem)] sm:top-auto sm:bottom-[25%]" />
          </motion.div>
          <motion.div className="absolute inset-0" style={parallax ? { x: lastNameX } : undefined}>
            <PixelWord word="TALUKDER" delay={0.3} className="-right-[6%] top-[max(29%,14.25rem)] sm:top-auto sm:bottom-[3%]" />
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-x-4 top-20 z-10 max-w-xs sm:inset-x-auto sm:right-[7%] sm:top-[20%]"
          variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } } }}
        >
          <motion.p variants={rise} className="text-xl font-medium italic tracking-tight sm:text-2xl">
            I&apos;m Sohan Talukder!
          </motion.p>
          <motion.p variants={rise} className="mt-3 text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
            I build mobile products with clarity and care, in React Native and Flutter.
          </motion.p>
          <motion.div variants={rise} aria-hidden className="hero-pixels mt-8 hidden sm:block">
            <span /><span /><span />
          </motion.div>
        </motion.div>

        <motion.ol
          aria-label="What I do"
          className="hero-roles absolute bottom-[6%] left-4 z-10 space-y-1 text-white [text-shadow:0_1px_12px_rgb(80_28_8/0.55)] sm:left-[6%]"
          variants={{ shown: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
        >
          {roles.map((role, index) => (
            <motion.li key={role.label} variants={rise} className={`flex items-baseline gap-3 ${role.indent}`}>
              <span className="text-sm font-semibold italic tabular-nums">({String(index + 1).padStart(2, "0")})</span>
              <span className="text-2xl font-medium italic tracking-[-0.03em] sm:text-4xl">{role.label}</span>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[52ch] text-lg leading-relaxed">
            Software engineer in Dhaka, building dependable apps, scalable UI systems, and modern product experiences.
          </p>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Button size="lg" asChild>
                <a href="#projects">
                  Selected work
                  <ArrowDown className="h-4 w-4" aria-hidden />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button size="lg" variant="outline" asChild>
                <a href="/sohan-talukder-cv.pdf" download="Sohan_Talukder_CV.pdf">
                  <Download className="h-4 w-4" aria-hidden />
                  Download CV
                </a>
              </Button>
            </Magnetic>
          </div>
        </div>

        <dl className="ember-card mt-10 grid grid-cols-2 overflow-hidden lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="border-border p-5 max-lg:odd:border-r max-lg:[&:nth-child(n+3)]:border-t lg:border-r">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
            </div>
          ))}
          <div className="border-border p-5 max-lg:border-t">
            <dt className="text-sm text-muted-foreground">Elsewhere</dt>
            <dd className="-mt-1.5 flex flex-wrap gap-x-3">
              {elsewhere.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="ember-link text-sm">
                  {link.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
