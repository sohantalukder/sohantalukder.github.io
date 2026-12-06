import Image from "next/image"
import { Section } from "@/components/section"
import { siteConfig } from "@/lib/site-config"

const facts = [
  { value: "4+", label: "Years shipping" },
  { value: "5", label: "Client products" },
  { value: "3", label: "Npm packages" },
]

export default function AboutSection() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
      <Section
        id="introduction"
        title="Engineering products from idea to everyday use"
        className="lg:col-span-7"
      >
        <div className="space-y-5">
          <p className="lead">
            I&apos;m a JavaScript and TypeScript developer based in Bangladesh with 4+ years of experience building
            mobile and web applications. I focus on React Native and Flutter for iOS and Android, plus React and Next.js
            for the web.
          </p>
          <p className="lead">
            I care about clean architecture, maintainable code, reliable releases, and interfaces that feel considered.
            I&apos;m always learning, contributing to open source, and looking for better ways to turn complex
            requirements into simple product experiences.
          </p>
        </div>
        <dl className="mt-10 grid grid-cols-3 border-t border-border">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col border-r border-border py-5 pl-4 first:pl-0 last:border-r-0">
              <dt className="label-mono mt-2 text-faint">{fact.label}</dt>
              <dd className="order-first font-display text-5xl font-bold leading-none">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <figure className="lg:col-span-4 lg:col-start-9 lg:pt-14">
        <div className="corner-frame relative aspect-[768/1035] overflow-hidden border border-border bg-card">
          <Image
            src={siteConfig.images.portrait}
            alt={`${siteConfig.primaryName}, Software Engineer and Mobile Developer`}
            fill
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="object-contain object-bottom grayscale"
          />
          <span aria-hidden className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_2px,rgb(0_0_0/0.18)_2px_3px)]" />
        </div>
        <figcaption className="label-mono mt-3 flex justify-between text-faint">
          <span>sohan.dev</span>
          <span>Dhaka, BD</span>
        </figcaption>
      </figure>
    </div>
  )
}
