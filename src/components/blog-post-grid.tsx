import { ArrowUpRight } from "lucide-react"
import type { BlogPost } from "@/lib/medium-rss"
import { siteConfig } from "@/lib/site-config"

function formatDate(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return "Recent"
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
}

export function BlogPostGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <>
      <ol className="border-b border-border">
        {posts.map((post) => (
          <li key={post.guid || post.link} className="border-t border-border">
            <article>
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-3 py-7 sm:grid-cols-9 sm:gap-6"
            >
              <span className="text-sm font-medium tabular-nums text-muted-foreground sm:col-span-2">
                {formatDate(post.pubDate)}
              </span>
              <div className="sm:col-span-6">
                <h3 className="block text-xl font-medium italic leading-snug tracking-[-0.02em] transition-[color,translate] duration-300 group-hover:translate-x-2 group-hover:text-brand sm:text-2xl">
                  {post.title}
                </h3>
                {post.description ? (
                  <span className="mt-2 line-clamp-2 block max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </span>
                ) : null}
                <span className="mt-3 block text-xs font-medium text-muted-foreground">
                  {post.readMinutes} min read · {post.categories.slice(0, 2).join(" · ")}
                </span>
              </div>
              <ArrowUpRight className="ember-arrow hidden h-5 w-5 justify-self-end sm:col-span-1 sm:block" aria-hidden />
            </a>
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-8">
        <a href={siteConfig.social.medium} target="_blank" rel="noopener noreferrer" className="ember-link">
          All posts on Medium
          <ArrowUpRight className="ember-arrow h-4 w-4" aria-hidden />
        </a>
      </div>
    </>
  )
}
