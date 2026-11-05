import type { MetadataRoute } from 'next'
import { getSiteOrigin } from '@/lib/site-origin'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin()
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(origin ? { sitemap: new URL('/sitemap.xml', origin).toString() } : {}),
  }
}
