import type { Metadata } from "next"
import { InnerPage } from "@/components/inner-page"
import ContactSection from "@/components/contact-section"
import { pageMetadata } from "@/lib/site-config"

export const metadata: Metadata = pageMetadata(
  "/contact/",
  "Contact",
  "Get in touch with Md. Sohan Talukder about mobile products, design-system work or engineering conversations."
)

export default function ContactPage() {
  return (
    <InnerPage title="Contact" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}>
      <ContactSection />
    </InnerPage>
  )
}
