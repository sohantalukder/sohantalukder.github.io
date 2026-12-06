import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { InnerPage } from "@/components/inner-page"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <InnerPage title="404" crumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]}>
      <p className="label-mono border-b border-border pb-4 text-faint">[ Signal_lost ]</p>
      <p className="display-lg mt-10 max-w-3xl">This page doesn&apos;t exist</p>
      <p className="lead mt-6 max-w-xl">The link may be old or mistyped. Everything I&apos;ve built is one click away.</p>
      <Link href="/" className="btn-frame mt-10">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to home
      </Link>
    </InnerPage>
  )
}
