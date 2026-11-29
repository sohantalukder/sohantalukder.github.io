import { Section } from "@/components/section"
import { Tilt } from "@/components/motion"
import { ExternalLink } from "@/components/projects-section"
import { sideProjects } from "@/lib/projects"
import { siteConfig } from "@/lib/site-config"

export function SideProjectsSection() {
  return (
    <Section
      id="side-projects"
      label="Side projects"
      title="Built after hours."
      intro="Smaller apps I build to try new tools and ideas. The code is on GitHub."
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {sideProjects.map((project) => (
          <li key={project.name}>
            <Tilt className="ember-card flex h-full flex-col p-7">
            <h3 className="text-2xl font-medium italic tracking-[-0.03em]">{project.name}</h3>
            <p className="mt-2 max-w-[48ch] leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-4 text-sm font-medium">{project.stack.join(" · ")}</p>
            <div className="mt-3 flex gap-x-6">
              <ExternalLink href={project.github}>Code</ExternalLink>
              {project.live ? <ExternalLink href={project.live}>Live</ExternalLink> : null}
            </div>
            </Tilt>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ExternalLink href={`${siteConfig.social.github}?tab=repositories`}>All repositories on GitHub</ExternalLink>
      </div>
    </Section>
  )
}
