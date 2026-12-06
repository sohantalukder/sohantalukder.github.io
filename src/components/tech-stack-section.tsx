import { Section } from "@/components/section"


type TechnologyGroup = {
  title: string
  description: string
  technologies: string[]
}

const technologyGroups: TechnologyGroup[] = [
  {
    title: "Mobile",
    description: "Native-feeling experiences across iOS and Android.",
    technologies: [
      "React Native",
      "Flutter",
      "Dart",
      "Swift",
    ],
  },
  {
    title: "Frontend",
    description: "Type-safe interfaces with reusable foundations.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
    ],
  },
  {
    title: "Backend / Data",
    description: "Practical services and reliable data flows.",
    technologies: [
      "Node.js",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    title: "Delivery",
    description: "Tools that carry work from commit to production.",
    technologies: [
      "Git",
      "AWS",
      "Docker",
      "CI/CD",
    ],
  },
]

export function TechStackSection() {
  return (
    <Section id="stack" title="The tools I reach for">
      <ul className="border-t border-border">
        {technologyGroups.map((group, index) => (
          <li key={group.title} className="grid gap-4 border-b border-border py-7 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="label-mono text-[0.55rem] text-faint">Sector_{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-mono text-sm font-bold uppercase tracking-[0.2em]">{group.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{group.description}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 md:col-span-8">
              {group.technologies.map((name) => (
                <li key={name} className="pill">{name}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
