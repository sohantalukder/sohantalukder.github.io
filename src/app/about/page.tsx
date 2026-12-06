import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { InnerPage } from "@/components/inner-page"
import AboutSection from "@/components/about-section"
import { ProcessSection } from "@/components/process-section"
import ExperienceSection from "@/components/experience-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { Section } from "@/components/section"
import { pageMetadata } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata(
  "/about/",
  "About",
  "Md. Sohan Talukder is a software engineer in Dhaka with 4+ years building React Native and Flutter apps. How he works, where he has worked and the tools he uses."
)

export default function AboutPage() {
  return (
    <InnerPage title="About" crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}>
      <AboutSection />
      <ProcessSection />
      <ExperienceSection />
      <TechStackSection />
      <Section
        id="next"
        title={<>Tell me what<br />you&apos;re building</>}
        intro="I'm open to thoughtful mobile products, design-system work, and engineering conversations."
      >
        <Link href="/contact/" className="btn-frame">
          Start a conversation
          <ArrowUpRight className="link-arrow h-4 w-4" aria-hidden />
        </Link>
      </Section>
    </InnerPage>
  )
}
