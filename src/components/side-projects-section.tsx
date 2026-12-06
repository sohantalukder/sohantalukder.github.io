import { Section } from "@/components/section"
import { ExternalLink } from "@/components/external-link"
import { sideProjects } from "@/lib/projects"
import { siteConfig } from "@/lib/site-config"

export function SideProjectsSection() {
  return (
    <Section
      id="side-projects"
      title="Built after hours"
      intro="Smaller apps I build to try new tools and ideas. The code is on GitHub."
    >
      <ul className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {sideProjects.map((project) => (
          <li key={project.name} className="dot-card flex flex-col border-b border-r border-border p-6 sm:p-8">
            <h3 className="display-sm">{project.name}</h3>
            <p className="lead mt-3 text-[0.95rem]">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="pill">{item}</li>
              ))}
            </ul>
            <div className="mt-auto flex gap-x-5 pt-4">
              <ExternalLink href={project.github}>Code</ExternalLink>
              {project.live ? <ExternalLink href={project.live}>Live</ExternalLink> : null}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <ExternalLink href={`${siteConfig.social.github}?tab=repositories`}>All repositories on GitHub</ExternalLink>
      </div>
    </Section>
  )
}
