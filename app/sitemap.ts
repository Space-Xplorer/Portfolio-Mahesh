import type { MetadataRoute } from 'next'
import { getPublishedProjects } from '@/lib/content/queries'
import { getSiteOrigin } from '@/lib/site-origin'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin()
  if (!origin) return []
  const staticRoutes = ['', '/about', '/playground']
  const projectRoutes = getPublishedProjects().map((project) => `/work/${project.slug}`)
  return [...staticRoutes, ...projectRoutes].map((path) => ({
    url: new URL(path, origin).toString(),
    lastModified: new Date(),
  }))
}
