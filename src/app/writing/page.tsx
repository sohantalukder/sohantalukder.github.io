import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"
import { BlogSection } from "@/components/blog-section"
import { pageMetadata } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata(
  "/writing/",
  "Writing",
  "Articles by Md. Sohan Talukder on mobile development, engineering decisions and building better product experiences."
)

export default function WritingPage() {
  return (
    <InnerPage title="Writing" crumbs={[{ label: "Home", href: "/" }, { label: "Writing" }]}>
      <BlogSection />
    </InnerPage>
  )
}
