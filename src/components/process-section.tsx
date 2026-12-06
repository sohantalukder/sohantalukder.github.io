import { Section } from "@/components/section"

const steps = [
  { label: "Distill", text: "Distilling complex journeys into effortless mobile moments." },
  { label: "Protect", text: "Engineering quiet confidence into every financial interaction." },
  { label: "Systemize", text: "Turning repeated decisions into systems that scale." },
  { label: "Share", text: "Releasing hard-won patterns as tools others can reuse." },
]

export function ProcessSection() {
  return (
    <Section id="process" title="How I work">
      <ol className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.label} className="dot-card border-b border-r border-border p-6 sm:p-8 lg:min-h-72">
            <p className="label-mono font-bold">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="display-sm mt-5">{step.label}</h3>
            <p className="lead mt-3 text-[0.95rem]">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
