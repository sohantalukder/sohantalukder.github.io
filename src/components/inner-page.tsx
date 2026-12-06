import Link from "next/link"
import type { ReactNode } from "react"

type Crumb = { label: string; href?: string }

/**
 * Inner page shell: breadcrumb and giant right-aligned title, then the page content.
 *
 * On large screens the title stays pinned top-right while content scrolls beneath it.
 */
export function InnerPage({ title, crumbs, children }: { title: string; crumbs: Crumb[]; children: ReactNode }) {
  return (
    <>
      <header className="pointer-events-none relative z-30 px-5 pt-20 text-right sm:px-10 lg:fixed lg:right-0 lg:top-0 lg:pt-6">
        <nav aria-label="Breadcrumb" className="pointer-events-auto">
          <ol className="flex justify-end gap-2 font-mono text-xs uppercase tracking-[0.06em]">
            {crumbs.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden className="text-faint">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="inline-flex min-h-6 items-center text-muted-foreground transition-colors hover:text-foreground">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="inline-flex min-h-6 items-center font-bold">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="rise display-xl mt-1 lg:mt-2 [--d:80ms]">{title}</h1>
      </header>
      <main className="mx-auto max-w-[86rem] px-5 pb-40 pt-10 sm:px-10 lg:px-14 lg:pt-44">{children}</main>
    </>
  )
}
