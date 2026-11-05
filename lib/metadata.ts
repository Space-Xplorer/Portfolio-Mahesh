import type { Metadata } from 'next'
import { site } from '@/content/site'
import { getSiteOrigin } from '@/lib/site-origin'

export function createPageMetadata(
  title: string,
  description: string,
  pathname = '/',
): Metadata {
  const fullTitle = title === site.name ? title : `${title} — ${site.name}`
  const origin = getSiteOrigin()

  return {
    title: fullTitle,
    description,
    ...(origin ? { metadataBase: origin, alternates: { canonical: pathname } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  }
}
