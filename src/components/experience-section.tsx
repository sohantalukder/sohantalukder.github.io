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
    <Section id="experience" title="Four years of shipping">
      <ol className="border-t border-border">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.duration}`} className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-8">
            <p className="label-mono text-faint md:col-span-3 md:pt-2">{experience.duration}</p>
            <div className="md:col-span-9">
              <h3 className="display-sm text-[1.6rem]">
                {experience.position}
                <span className="text-muted-foreground"> · {experience.company}</span>
              </h3>
              <p className="label-mono mt-2 text-faint">{experience.location}</p>
              <p className="lead mt-4 max-w-[64ch]">{experience.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {experience.tech.map((item) => (
                  <li key={item} className="pill">{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
