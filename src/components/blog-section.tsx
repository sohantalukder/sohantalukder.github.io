import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { getMediumPosts, type BlogPost } from "@/lib/medium-rss"
import { BlogPostGrid } from "@/components/blog-post-grid"
import { Section } from "@/components/section"
import { siteConfig } from "@/lib/site-config"

function MediumLink({ children }: { children: string }) {
  return (
    <Link href={siteConfig.social.medium} target="_blank" rel="noopener noreferrer" className="ember-link">
      {children}
      <ArrowUpRight className="ember-arrow h-4 w-4" aria-hidden />
    </Link>
  )
}

function BlogShell({ children }: { children: ReactNode }) {
  return (
    <Section
      id="blog"
      label="Writing"
      title="Notes from the work."
      intro="Practical thoughts on mobile development, engineering decisions, and building better product experiences."
    >
      {children}
    </Section>
  )
}

export async function BlogSection() {
  let posts: BlogPost[] = []
  try {
    posts = await getMediumPosts(6)
  } catch {
    return (
      <BlogShell>
        <div className="flex flex-col items-start gap-5 border-y border-border py-8">
          <p className="text-muted-foreground">My latest articles live on Medium.</p>
          <MediumLink>Read my articles on Medium</MediumLink>
        </div>
      </BlogShell>
    )
  }

  if (posts.length === 0) {
    return (
      <BlogShell>
        <div className="flex flex-col items-start gap-5 border-y border-border py-8">
          <p className="text-muted-foreground">No blog posts found.</p>
          <MediumLink>Visit Medium profile</MediumLink>
        </div>
      </BlogShell>
    )
  }

  return <BlogShell><BlogPostGrid posts={posts} /></BlogShell>
}
