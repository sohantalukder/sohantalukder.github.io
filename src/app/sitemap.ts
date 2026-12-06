import { MetadataRoute } from 'next'
import { absoluteUrl, siteConfig } from '@/lib/site-config'
import { projectPath, projects } from '@/lib/projects'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url },
    ...["/projects/", "/about/", "/writing/", "/contact/"].map((path) => ({ url: absoluteUrl(path) })),
    ...projects.map((project) => ({ url: absoluteUrl(projectPath(project)) })),
  ]
}
