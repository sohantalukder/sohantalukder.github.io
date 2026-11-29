import { Section } from "@/components/section"

const facts = [
  { value: "4+", label: "Years shipping software" },
  { value: "5", label: "Client products" },
  { value: "3", label: "Open-source packages" },
]

export default function AboutSection() {
  return (
    <Section id="about" label="About" title="Engineering products from idea to everyday use.">
      <div className="grid gap-12 md:grid-cols-9 md:gap-6">
        <div className="space-y-5 text-lg leading-relaxed md:col-span-6">
          <p>
            I&apos;m a JavaScript and TypeScript developer based in Bangladesh
            with 4+ years of experience building mobile and web applications.
            I focus on React Native and Flutter for iOS and Android, plus React
            and Next.js for the web.
          </p>
          <p className="text-muted-foreground">
            I care about clean architecture, maintainable code, reliable
            releases, and interfaces that feel considered. I&apos;m always
            learning, contributing to open source, and looking for better ways
            to turn complex requirements into simple product experiences.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-6 md:col-span-3 md:grid-cols-1">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col border-t border-border pt-3">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="order-first font-pixel text-5xl text-brand">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
