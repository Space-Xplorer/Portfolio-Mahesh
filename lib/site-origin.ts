import 'server-only'
import { site } from '@/content/site'

/** Prefer an explicit canonical origin; Vercel supplies the production domain at build time. */
export function getSiteOrigin(): URL | undefined {
  const configuredOrigin =
    site.origin ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL
  if (!configuredOrigin) return undefined

  const parsedOrigin = new URL(
    site.origin ? configuredOrigin : `https://${configuredOrigin}`,
  )
  if (parsedOrigin.protocol !== 'https:') {
    throw new Error('Site origin must use HTTPS.')
  }
  return new URL(parsedOrigin.origin)
}
