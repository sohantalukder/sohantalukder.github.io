import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-32 sm:px-6 lg:px-8">
        <p className="font-pixel text-6xl text-brand sm:text-8xl">404</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-medium italic tracking-[-0.05em] text-balance sm:text-7xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
          The link may be old or mistyped. Everything I&apos;ve built is on the home page.
        </p>
        <Link href="/" className="ember-link mt-10">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  )
}
