import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExternalLink } from "@/components/projects-section"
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

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-10 lg:grid-cols-12 lg:gap-8">
      <h2 className="text-sm font-medium lg:col-span-3">{label}</h2>
      <div className="lg:col-span-9">{children}</div>
    </div>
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
    <div className="min-h-screen">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 pb-8 pt-28 sm:px-6 lg:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Link href="/#projects" className="ember-link text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          All work
        </Link>

        <header className="grid gap-10 pb-12 pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium tabular-nums">
              <span className="font-pixel text-base text-brand">{String(index + 1).padStart(2, "0")}</span>
              <span className="ml-3">Case study</span>
            </p>
            <h1 className="mt-6 text-[clamp(3rem,8vw,6rem)] font-medium italic leading-[0.95] tracking-[-0.05em] text-balance">
              {project.name}<span className="text-brand">.</span>
            </h1>
            <p className="mt-8 max-w-[58ch] text-xl leading-relaxed">{project.summary}</p>
          </div>
          <dl className="grid grid-cols-2 gap-6 self-end text-sm lg:col-span-4 lg:grid-cols-1">
            <div className="border-t border-border pt-3">
              <dt className="text-muted-foreground">Sector</dt>
              <dd className="mt-1 font-medium">{project.sector}</dd>
            </div>
            <div className="border-t border-border pt-3">
              <dt className="text-muted-foreground">Platforms</dt>
              <dd className="mt-1 font-medium">{projectPlatforms(project)}</dd>
            </div>
            <div className="col-span-2 border-t border-border pt-3 lg:col-span-1">
              <dt className="text-muted-foreground">My role</dt>
              <dd className="mt-1 font-medium">Mobile developer · {project.stack[0].items[0]}</dd>
            </div>
          </dl>
        </header>

        {project.screenshots.length > 0 ? (
          <section aria-label={`${project.name} screenshots`} className="-mx-4 overflow-x-auto border-t border-border px-4 py-10 sm:mx-0 sm:px-0">
            <ul className="flex gap-4 sm:gap-6">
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

        <Row label="The challenge">
          <p className="max-w-[58ch] text-2xl font-medium leading-snug tracking-tight">{project.caseStudy.challenge}</p>
        </Row>

        <Row label="What I did">
          <ol className="max-w-[62ch] space-y-5">
            {project.caseStudy.approach.map((step, stepIndex) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] text-lg leading-relaxed">
                <span className="text-sm font-medium tabular-nums text-brand">{String(stepIndex + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </Row>

        <Row label="Result">
          <p className="max-w-[40ch] text-3xl font-semibold leading-tight tracking-[-0.03em]">{project.caseStudy.result}</p>
        </Row>

        <Row label="Tech breakdown">
          <dl className="grid gap-6 sm:grid-cols-3">
            {project.stack.map((group) => (
              <div key={group.label}>
                <dt className="text-sm text-muted-foreground">{group.label}</dt>
                <dd className="mt-2 space-y-1 font-medium">
                  {group.items.map((item) => (
                    <span key={item} className="block">{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Row>

        <Row label="See it live">
          <div className="flex flex-wrap gap-x-6">
            {projectLinks(project).map((link) => (
              <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>
            ))}
          </div>
        </Row>

        <nav aria-label="Next project" className="border-y border-border">
          <Link href={projectPath(next)} className="group flex items-center justify-between gap-6 py-10">
            <span>
              <span className="block text-sm font-medium text-muted-foreground">Next project</span>
              <span className="mt-2 block text-4xl font-medium italic tracking-[-0.04em] transition-colors duration-200 group-hover:text-brand sm:text-5xl">
                {next.name}
              </span>
            </span>
            <ArrowRight className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
