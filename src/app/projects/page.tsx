import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"
import { ProjectsSection } from "@/components/projects-section"
import { OpenSourceSection } from "@/components/open-source-section"
import { SideProjectsSection } from "@/components/side-projects-section"
import { pageMetadata } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata(
  "/projects/",
  "Projects",
  "Mobile products across fintech, risk intelligence, CRM, education and commerce, plus open-source React Native packages and side projects by Md. Sohan Talukder."
)

export default function ProjectsPage() {
  return (
    <InnerPage title="Projects" crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}>
      <ProjectsSection />
      <OpenSourceSection />
      <SideProjectsSection />
    </InnerPage>
  )
}
