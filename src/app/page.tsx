import { Navigation } from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import { ProjectsSection } from "@/components/projects-section"
import { ScrollStorySection } from "@/components/scroll-story-section"
import { SideProjectsSection } from "@/components/side-projects-section"
import { OpenSourceSection } from "@/components/open-source-section"
import AboutSection from "@/components/about-section"
import ExperienceSection from "@/components/experience-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { BlogSection } from "@/components/blog-section"
import ContactSection from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ScrollStorySection />
        <SideProjectsSection />
        <OpenSourceSection />
        <AboutSection />
        <ExperienceSection />
        <TechStackSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
