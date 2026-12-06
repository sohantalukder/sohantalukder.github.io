import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { InnerPage } from "@/components/inner-page"
import { ExternalLink } from "@/components/external-link"
import { projectLinks, projectPath, projectPlatforms, projects } from "@/lib/projects"
import { absoluteUrl, siteConfig } from "@/lib/site-config"

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug)
  if (!project) return {}

  const url = absoluteUrl(projectPath(project))
  const ogImage = absoluteUrl(siteConfig.images.openGraph)
  const title = `${project.name} — ${project.sector} case study`
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: project.summary, images: [ogImage] },
    twitter: { card: "summary_large_image", title, description: project.summary, images: [ogImage] },
  }
}

function Row({ index, label, children }: { index: number; label: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 lg:grid-cols-12 lg:gap-8">
      <h2 className="label-mono flex gap-3 text-faint lg:col-span-3 lg:pt-1">
        <span className="font-bold text-foreground">{String(index).padStart(2, "0")}</span>
        {label}
      </h2>
      <div className="lg:col-span-9">{children}</div>
    </section>
  )
}

export default async function ProjectPage({ params }: Params) {
  const project = findProject((await params).slug)
  if (!project) notFound()

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: absoluteUrl(projectPath(project)),
    keywords: project.stack.flatMap((group) => group.items).join(", "),
    author: { "@id": `${siteConfig.url}#person` },
    ...(project.screenshots[0] && { image: absoluteUrl(project.screenshots[0]) }),
    ...(project.demo && { sameAs: project.demo }),
  }

  return (
    <InnerPage title={project.name} crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects/" }, { label: `Case ${String(index + 1).padStart(2, "0")}` }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="grid gap-10 pb-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="max-w-[56ch] text-xl font-light leading-relaxed">{project.summary}</p>
        </div>
        <dl className="grid grid-cols-2 gap-6 self-end lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          <div className="border-t border-border pt-3">
            <dt className="label-mono text-faint">Sector</dt>
            <dd className="mt-1 font-mono text-sm">{project.sector}</dd>
          </div>
          <div className="border-t border-border pt-3">
            <dt className="label-mono text-faint">Platforms</dt>
            <dd className="mt-1 font-mono text-sm">{projectPlatforms(project)}</dd>
          </div>
          <div className="col-span-2 border-t border-border pt-3 lg:col-span-1">
            <dt className="label-mono text-faint">My role</dt>
            <dd className="mt-1 font-mono text-sm">Mobile developer · {project.stack[0].items[0]}</dd>
          </div>
        </dl>
      </header>

      {project.screenshots.length > 0 ? (
        <section aria-label={`${project.name} screenshots`} className="-mx-5 overflow-x-auto border-t border-border px-5 py-10 sm:mx-0 sm:px-0">
          <ul className="flex gap-5 p-2 sm:gap-8">
            {project.screenshots.map((src, shotIndex) => (
              <li key={src} className="phone-frame w-44 shrink-0 sm:w-56">
                <Image
                  src={src}
                  alt={`${project.name} app screen ${shotIndex + 1}`}
                  width={600}
                  height={1299}
                  sizes="224px"
                  className="block h-auto w-full"
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Row index={1} label="The challenge">
        <p className="max-w-[58ch] text-2xl font-light leading-snug">{project.caseStudy.challenge}</p>
      </Row>

      <Row index={2} label="What I did">
        <ol className="max-w-[62ch] space-y-5">
          {project.caseStudy.approach.map((step, stepIndex) => (
            <li key={step} className="lead grid grid-cols-[2.5rem_1fr]">
              <span className="font-mono text-xs text-faint">{String(stepIndex + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </Row>

      <Row index={3} label="Result">
        <p className="display-md max-w-[24ch]">{project.caseStudy.result}</p>
      </Row>

      <Row index={4} label="Tech breakdown">
        <dl className="grid gap-8 sm:grid-cols-3">
          {project.stack.map((group) => (
            <div key={group.label}>
              <dt className="label-mono text-faint">{group.label}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="pill">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row index={5} label="See it live">
        <div className="flex flex-wrap gap-x-6">
          {projectLinks(project).map((link) => (
            <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>
          ))}
        </div>
      </Row>

      <nav aria-label="Next project" className="border-y border-border">
        <Link href={projectPath(next)} data-cursor="Next project" className="group flex items-center justify-between gap-6 py-10">
          <span>
            <span className="label-mono block text-faint">Next project</span>
            <span className="display-lg mt-3 block text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              {next.name}
            </span>
          </span>
          <ArrowRight className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
        </Link>
      </nav>
    </InnerPage>
  )
}
