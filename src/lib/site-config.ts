import type { Metadata } from "next"

export const siteConfig = {
  url: "https://sohantalukder.github.io/",
  name: "Sohan Talukder Portfolio",
  primaryName: "Md. Sohan Talukder",
  title: "Md. Sohan Talukder | Software Engineer & Mobile Developer",
  description:
    "Md. Sohan Talukder is a software engineer in Dhaka specializing in React Native and Flutter mobile apps. Explore his projects, experience, and writing.",
  locale: "en_US",
  language: "en-US",
  email: "mdtalukder.sohan@gmail.com",
  images: {
    openGraph: "/og-image.png",
    portrait: "/sohan-editorial.webp",
  },
  social: {
    github: "https://github.com/sohantalukder",
    linkedin: "https://linkedin.com/in/sohantalukder",
    medium: "https://sohantalukder.medium.com",
    twitter: "https://twitter.com/sohantalukder0",
    twitterHandle: "@sohantalukder0",
  },
} as const

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString()
}

/** Shortens text to fit a search result snippet (about 155 characters), cutting at a word boundary. */
export function snippet(text: string, max = 155): string {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,;:\s—-]+$/, "")}…`
}

/** Metadata for an inner page: its own title, description, canonical URL and social card. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path)
  const socialTitle = `${title} | ${siteConfig.primaryName}`
  const images = [{ url: absoluteUrl(siteConfig.images.openGraph), width: 1200, height: 630, alt: `${siteConfig.primaryName}, Software Engineer and Mobile Developer` }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: socialTitle, description, images, siteName: siteConfig.name, locale: siteConfig.locale },
    twitter: { card: "summary_large_image", title: socialTitle, description, images, site: siteConfig.social.twitterHandle, creator: siteConfig.social.twitterHandle },
  }
}
