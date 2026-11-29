import { Section } from "@/components/section"

type Experience = {
  position: string
  location: string
  company: string
  duration: string
  description: string
  tech: string[]
}

const experiences: Experience[] = [
  {
    position: "Software Engineer",
    location: "Dhanmondi, Dhaka",
    company: "Selise Digital Platforms",
    duration: "Oct 2024 - Present",
    description:
      "Developing high-quality, cross-platform mobile applications with React Native and Flutter, including the Prime Now banking app, with a focus on user-centric designs and robust functionality.",
    tech: ["React Native", "Flutter", "Dart", "JavaScript", "TypeScript", "Mobile Development"],
  },
  {
    position: "Software Engineer",
    location: "Uttara, Dhaka",
    company: "Orangetoolz",
    duration: "Jul 2023 - Oct 2024",
    description:
      "Cross-platform mobile app development using React Native, providing quick solutions and troubleshooting support for complex technical issues.",
    tech: ["React Native", "JavaScript", "Mobile Apps", "Problem Solving"],
  },
  {
    position: "Jr. Software Engineer",
    location: "Nikunja, Dhaka",
    company: "TechVillage",
    duration: "Jul 2022 - Jul 2023",
    description:
      "Mobile app development with React Native, team collaboration for testing and debugging operations to improve efficiency.",
    tech: ["React Native", "JavaScript", "Team Collaboration", "Testing"],
  },
  {
    position: "Intern Web Developer",
    location: "Shyamoli, Dhaka",
    company: "Bangla Puzzle Limited",
    duration: "Mar 2022 - Jun 2022",
    description:
      "Learning web technologies, collaborating with development teams, and working with CSS frameworks like Tailwind CSS and Material UI.",
    tech: ["Web Development", "Tailwind CSS", "Material UI", "Chakra UI"],
  },
]

export default function ExperienceSection() {
  return (
    <Section id="experience" label="Experience" title="Four years of shipping.">
      <ol className="border-b border-border">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.duration}`} className="grid gap-4 border-t border-border py-8 md:grid-cols-9 md:gap-6">
            <p className="text-sm font-medium tabular-nums text-muted-foreground md:col-span-2">{experience.duration}</p>
            <div className="md:col-span-7">
              <h3 className="text-2xl font-medium italic tracking-[-0.03em] sm:text-3xl">
                {experience.position}
                <span className="text-muted-foreground"> · {experience.company}</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{experience.location}</p>
              <p className="mt-4 max-w-[62ch] leading-relaxed text-foreground/85">{experience.description}</p>
              <p className="mt-4 text-sm font-medium">{experience.tech.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
