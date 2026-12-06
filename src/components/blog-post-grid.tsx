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
      <ol className="border-t border-border">
        {posts.map((post, index) => (
          <li key={post.guid || post.link} className="border-b border-border">
            <article>
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Read post"
                className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8"
              >
                <span className="label-mono flex gap-3 text-faint md:col-span-3 md:pt-2">
                  <span className="font-bold text-foreground">{String(index + 1).padStart(2, "0")}</span>
                  {formatDate(post.pubDate)}
                </span>
                <span className="md:col-span-8">
                  <h3 className="display-sm text-[1.7rem] text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                    {post.title}
                  </h3>
                  {post.description ? (
                    <span className="lead mt-2 line-clamp-2 block max-w-[64ch] text-[0.95rem]">{post.description}</span>
                  ) : null}
                  <span className="mt-4 flex flex-wrap gap-2">
                    <span className="pill">{post.readMinutes} min read</span>
                    {post.categories.slice(0, 2).map((category) => (
                      <span key={category} className="pill">{category}</span>
                    ))}
                  </span>
                </span>
                <ArrowUpRight className="link-arrow hidden h-5 w-5 justify-self-end text-muted-foreground md:col-span-1 md:block" aria-hidden />
              </a>
            </article>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <a href={siteConfig.social.medium} target="_blank" rel="noopener noreferrer" className="link-mono">
          All posts on Medium
          <ArrowUpRight className="link-arrow h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    </>
  )
}
