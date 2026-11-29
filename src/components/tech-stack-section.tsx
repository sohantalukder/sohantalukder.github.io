import { Braces, Cloud } from "lucide-react"
import { Section } from "@/components/section"
import { Tilt } from "@/components/motion"
import type { ComponentType, SVGProps } from "react"
import {
  SiDart,
  SiDocker,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSwift,
  SiTypescript,
} from "react-icons/si"

type TechIcon = ComponentType<SVGProps<SVGSVGElement>>

type Technology = {
  name: string
  icon: TechIcon
}

type TechnologyGroup = {
  title: string
  description: string
  technologies: Technology[]
}

const technologyGroups: TechnologyGroup[] = [
  {
    title: "Mobile",
    description: "Native-feeling experiences across iOS and Android.",
    technologies: [
      { name: "React Native", icon: SiReact },
      { name: "Flutter", icon: SiFlutter },
      { name: "Dart", icon: SiDart },
      { name: "Swift", icon: SiSwift },
    ],
  },
  {
    title: "Frontend",
    description: "Type-safe interfaces with reusable foundations.",
    technologies: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
    ],
  },
  {
    title: "Backend / Data",
    description: "Practical services and reliable data flows.",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "REST APIs", icon: Braces },
    ],
  },
  {
    title: "Delivery",
    description: "Tools that carry work from commit to production.",
    technologies: [
      { name: "Git", icon: SiGit },
      { name: "AWS", icon: Cloud },
      { name: "Docker", icon: SiDocker },
      { name: "CI/CD", icon: SiGithubactions },
    ],
  },
]

export function TechStackSection() {
  return (
    <Section id="stack" label="Stack" title="The tools I reach for.">
      <div className="grid gap-5 sm:grid-cols-2">
        {technologyGroups.map((group) => (
          <Tilt key={group.title} className="ember-card p-7">
            <h3 className="text-2xl font-medium italic tracking-[-0.03em]">{group.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm font-medium">
              {group.technologies.map(({ name, icon: Icon }) => (
                <li key={name} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </Tilt>
        ))}
      </div>
    </Section>
  )
}
