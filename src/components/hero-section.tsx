import Link from "next/link"
import type { CSSProperties } from "react"
import { ArrowUpRight, Download } from "lucide-react"
import { ParticlePortrait } from "@/components/particle-portrait"
import { siteConfig } from "@/lib/site-config"

const stats = [
  { value: "4+", label: "Years_shipping", fill: "86%" },
  { value: "3", label: "Npm_packages", fill: "60%" },
]

const details = [
  { label: "Role", value: "Software engineer" },
  { label: "Company", value: "Selise Digital" },
  { label: "Stack", value: "React Native / Flutter" },
  { label: "Based", value: "Dhaka, BD" },
  { label: "Response", value: "1–2 days" },
]

const ticker = [
  { text: "React Native" },
  { tag: "Role", text: "Software engineer" },
  { tag: "Status", text: "Open to projects" },
  { text: "Flutter" },
  { tag: "Based", text: "Dhaka" },
]

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties

function TickerLine() {
  return (
    <span className="flex shrink-0 items-center gap-6 pr-6">
      {ticker.map((item) => (
        <span key={item.text} className="flex items-center gap-6">
          {item.tag ? <span className="rounded-sm border border-border px-2 py-1 text-[0.55rem] font-normal tracking-[0.2em] text-faint">{item.tag}</span> : null}
          <span>{item.text}</span>
          <span aria-hidden className="size-1 rounded-full bg-faint" />
        </span>
      ))}
    </span>
  )
}

export default function HeroSection() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative min-h-[100svh] overflow-hidden">
      <h1 id="home-title" className="sr-only">
        {siteConfig.primaryName}: Software Engineer and Mobile Developer
      </h1>

      <div className="fade-in-slow absolute inset-x-0 top-0 h-[62svh] text-foreground lg:left-[calc(50%-4vw)] lg:top-[8svh] lg:h-[125svh] lg:w-[min(64rem,80vw)] lg:-translate-x-1/2">
        <ParticlePortrait src={siteConfig.images.portrait} />
      </div>

      <div className="relative grid min-h-[100svh] gap-4 px-3 pb-24 pt-[52svh] lg:grid-cols-2 lg:p-3">
        <div className="glass relative flex flex-col overflow-hidden rounded-lg lg:min-h-[calc(100svh-1.5rem)]">
          <div aria-hidden className="hidden h-[26%] border-b border-border lg:block" />

          <div className="flex-1 px-6 py-10 sm:px-12 lg:px-[4.5rem] lg:py-16">
            <p aria-hidden style={delay(200)} className="rise display-lg text-[clamp(3rem,4.9vw,4.4rem)]">
              <span className="display-outline block">Mobile</span>
              <span className="block">Engineer</span>
            </p>

            <p style={delay(300)} className="rise label-mono mt-8 flex items-center gap-4 text-muted-foreground">
              <span aria-hidden className="hidden h-px w-12 bg-muted-foreground/60 sm:block" />
              <span className="sm:whitespace-nowrap">[ React Native · Flutter · Open source ]</span>
              <span aria-hidden className="hidden h-px w-12 bg-muted-foreground/60 sm:block" />
            </p>

            <div style={delay(400)} className="rise mt-6 border-l border-border pl-5 sm:ml-16">
              <p className="max-w-[40ch] text-[0.78rem] uppercase leading-[1.7] tracking-[0.02em] text-muted-foreground">
                I build mobile products with clarity and care, in React Native and Flutter. Dependable apps, scalable UI systems, and tools other teams reuse.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6">
                <Link href="/projects/" className="link-mono" data-cursor="View work">
                  Selected work
                  <ArrowUpRight className="link-arrow h-3.5 w-3.5" aria-hidden />
                </Link>
                <a href="/sohan-talukder-cv.pdf" download="Sohan_Talukder_CV.pdf" className="link-mono">
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  Download CV
                </a>
              </div>
            </div>
          </div>

          <div aria-hidden className="overflow-hidden border-t border-border py-4 font-mono text-xs font-bold uppercase tracking-[0.3em]">
            <div className="ticker">
              <TickerLine />
              <TickerLine />
            </div>
          </div>
        </div>

        <div className="relative lg:flex lg:items-center lg:justify-center lg:pb-16">
          <aside
            aria-label="At a glance"
            style={delay(500)}
            className="rise corner-frame w-full bg-background/40 p-5 backdrop-blur-sm lg:ml-[18%] lg:w-[22rem] lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            <p className="label-mono flex items-center gap-3 text-muted-foreground">
              Engineer stats
              <span aria-hidden className="leader" />
              <span className="flex items-center gap-1.5 text-foreground"><span aria-hidden className="size-1 rounded-full bg-foreground" />Open</span>
            </p>

            <div className="mt-4 border-l border-border pl-4">
              <div className="grid grid-cols-2 gap-6 border-y border-border py-4">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="relative">
                    <span aria-hidden className="absolute right-0 top-0 font-mono text-[0.55rem] text-faint">0{index + 1}</span>
                    <p className="font-display text-[2.6rem] font-bold leading-none text-muted-foreground">{stat.value}</p>
                    <p className="label-mono mt-2 text-[0.55rem] text-faint">{stat.label}</p>
                    <span aria-hidden className="relative mt-3 block h-px bg-border">
                      <span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: stat.fill }} />
                      <span className="absolute -top-[2px] size-[5px] rounded-full bg-foreground" style={{ left: `calc(${stat.fill} - 2px)` }} />
                    </span>
                  </div>
                ))}
              </div>

              <dl className="mt-3 space-y-2.5">
                {details.map((detail) => (
                  <div key={detail.label} className="flex items-baseline">
                    <dt className="label-mono flex flex-1 items-baseline text-[0.55rem] text-faint">
                      {detail.label}
                      <span aria-hidden className="leader" />
                    </dt>
                    <dd className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.1em]">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
