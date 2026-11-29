"use client"

/** The visitor's current year. A client component, so a static export doesn't freeze the build year. */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>
}
