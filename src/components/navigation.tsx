"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Download, Globe } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { easeSmooth, Magnetic } from "@/components/motion"
import { siteConfig } from "@/lib/site-config"

const navItems = [
  { name: "Work", href: "/#projects" },
  { name: "Process", href: "/#process" },
  { name: "Open Source", href: "/#open-source" },
  { name: "About", href: "/#about" },
  { name: "Writing", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
]

const linkClass = "transition-colors duration-200 hover:text-brand focus-visible:text-brand"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion()
  const navRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    menuRef.current?.querySelector("a")?.focus()
    document.documentElement.style.overflow = "hidden"
    const background = [...document.querySelectorAll<HTMLElement>("body main, body footer")]
    background.forEach((node) => (node.inert = true))
    const toggle = toggleRef.current

    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", close)
    return () => {
      document.documentElement.style.overflow = ""
      background.forEach((node) => (node.inert = false))
      document.removeEventListener("keydown", close)
      toggle?.focus({ preventScroll: true })
    }
  }, [isOpen])

  return (
    <>
    <motion.nav
      ref={navRef}
      aria-label="Main"
      className={`fixed top-0 z-50 w-full transition-[background-color,backdrop-filter] duration-300 ${scrolled && !isOpen ? "bg-background/70 backdrop-blur-xl" : ""}`}
      initial={reduceMotion ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: easeSmooth }}
    >
      <div className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/#home" className={`flex min-h-11 items-center text-base font-semibold tracking-tight ${linkClass}`}>
          sohan.dev
        </Link>

        <div className="flex items-center gap-2 sm:gap-5">
          <Magnetic>
            <Link href="/#contact" className={`hidden min-h-11 items-center gap-2 text-sm font-semibold sm:flex ${linkClass}`}>
              <Globe className="h-4 w-4" aria-hidden />
              Let&apos;s talk
            </Link>
          </Magnetic>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="group relative flex size-11 flex-col items-center justify-center gap-1.5"
          >
            <span className={`h-0.5 w-6 bg-current transition-transform duration-300 ${isOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-current transition-transform duration-300 ${isOpen ? "-translate-y-1 -rotate-45" : "group-hover:translate-x-1"}`} />
          </button>
        </div>
      </div>

    </motion.nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id="site-menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-background"
            initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={reduceMotion ? undefined : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: easeSmooth }}
          >
            <div aria-hidden className="ember-glow pointer-events-none absolute -inset-x-[10%] -bottom-[20%] h-[60%] opacity-70" />
            <div className="relative mx-auto flex min-h-full max-w-7xl flex-col justify-between gap-12 px-4 pb-10 pt-28 sm:px-6 lg:px-8">
              <motion.ol
                className="space-y-1"
                initial="hidden"
                animate="shown"
                variants={{ shown: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              >
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    variants={reduceMotion ? undefined : { hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeSmooth } } }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`group flex items-baseline gap-4 py-1 ${linkClass}`}
                    >
                      <span className="font-pixel text-sm text-brand">{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-[clamp(2.5rem,7vw,5.5rem)] font-medium italic leading-[1.05] tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-3">
                        {item.name}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ol>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm">
                <a href={`mailto:${siteConfig.email}`} className={`min-h-11 content-center font-medium ${linkClass}`}>{siteConfig.email}</a>
                <div className="flex items-center gap-4">
                  <a href="/sohan-talukder-cv.pdf" download="Sohan_Talukder_CV.pdf" className={`flex min-h-11 items-center gap-2 font-medium ${linkClass}`}>
                    <Download className="h-4 w-4" aria-hidden />
                    Download CV
                  </a>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
