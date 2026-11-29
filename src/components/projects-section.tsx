import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/section"
import { projectLinks, projectPath, projectPlatforms, projects } from "@/lib/projects"

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      label="Selected work"
      title="Products built for real-world use."
      intro="Mobile products across fintech, risk intelligence, CRM, education, and commerce. Each one has a short case study."
    >
      <ol className="border-b border-border">
        {projects.map((project, index) => (
          <li key={project.slug} className="group grid gap-8 border-t border-border py-10 md:grid-cols-9 md:gap-6 md:py-14">
            <span className="font-pixel text-base text-brand md:col-span-1">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="md:col-span-5">
              <h3 className="text-3xl font-medium italic tracking-[-0.04em] sm:text-5xl">
                <Link href={projectPath(project)} className="transition-colors duration-200 hover:text-brand">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-4 max-w-[58ch] leading-relaxed text-foreground/80">{project.summary}</p>
              <p className="mt-5 max-w-[58ch] text-sm leading-relaxed">
                <span className="font-semibold text-brand">Result </span>
                {project.caseStudy.result}
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-muted-foreground">Sector</dt>
                  <dd className="mt-1 font-medium">{project.sector}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Platforms</dt>
                  <dd className="mt-1 font-medium">{projectPlatforms(project)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Built with</dt>
                  <dd className="mt-1 font-medium">{project.stack[0].items.join(", ")}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-x-6">
                <Link href={projectPath(project)} className="ember-link text-brand">
                  Read case study<span className="sr-only">: {project.name}</span>
                  <ArrowUpRight className="ember-arrow h-4 w-4" aria-hidden />
                </Link>
                {projectLinks(project).map((link) => (
                  <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>
                ))}
              </div>
            </div>

            {project.screenshots.length > 0 ? (
              <Link href={projectPath(project)} tabIndex={-1} aria-hidden className="phone-stack hidden items-start justify-end self-start md:col-span-3 md:flex">
                {project.screenshots.slice(0, 2).map((src) => (
                  <div key={src} className="phone-frame w-[8.5rem] lg:w-[10rem]">
                    <Image src={src} alt="" width={600} height={1299} sizes="160px" className="block h-auto w-full" />
                  </div>
                ))}
              </Link>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ember-link text-muted-foreground">
      {children}
      <ArrowUpRight className="ember-arrow h-4 w-4" aria-hidden />
    </a>
  )
}
