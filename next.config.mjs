/**
 * next.config.mjs
 *
 * Security headers applied to every route.
 *
 * Notes:
 * - Fonts: loaded via next/font/google (self-hosted at build time).
 *   No runtime requests to fonts.googleapis.com or fonts.gstatic.com needed.
 * - Formspree: contact form posts to https://formspree.io — allowed in connect-src.
 * - 'unsafe-inline' in script-src: required by Next.js for inline script chunks.
 *   If you later add a strict nonce-based CSP, revisit this.
 * - frame-ancestors 'none': prevents your site from being embedded in iframes (clickjacking).
 * - HSTS: 2-year max-age, includeSubDomains, preload-ready.
 */

const isDev = process.env.NODE_ENV === 'development'

const ContentSecurityPolicy = [
  "default-src 'self'",
  // Next.js requires 'unsafe-inline' for inline script chunks.
  // Dev mode also requires 'unsafe-eval' for React's error overlay and call-stack reconstruction.
  // Production never uses eval() — React drops it entirely in prod builds.
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
    : "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  // Inline styles are used by Next.js and CSS-in-JS patterns.
  "style-src 'self' 'unsafe-inline'",
  // Fonts are self-hosted via next/font — no external font CDN needed.
  "font-src 'self'",
  // Images: self + data URIs (used by Next.js Image) + blob (canvas exports if any).
  "img-src 'self' data: blob:",
  // Formspree endpoint for the contact form. Add other APIs here if needed.
  "connect-src 'self' https://formspree.io https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  // No frames, objects, or base tag overrides.
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  // Blocks your site from being loaded inside an iframe anywhere.
  "frame-ancestors 'none'",
  // Only load resources over HTTPS.
  "upgrade-insecure-requests",
].join('; ')

const securityHeaders = [
  // Prevent MIME-type sniffing attacks.
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Block iframe embedding (redundant with CSP frame-ancestors but belt-and-suspenders).
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // Control referrer information sent with requests.
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // Disable browser features you don't use.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  // Enable DNS prefetching for performance.
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // Force HTTPS for 2 years. Only add `preload` if you intend to submit to the HSTS preload list.
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  },
  // The full CSP policy.
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy,
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Apply to every route.
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },

  // Restore browser scroll position on Back/Forward navigation.
  // Next.js App Router respects the browser's native scroll restoration
  // when this is set; without it the router resets scroll on every navigation.
  experimental: {
    scrollRestoration: true,
  },

  // Image optimisation — Next.js handles WebP/AVIF conversion, resizing, and caching.
  images: {
    // Modern formats served automatically where the browser supports them.
    formats: ['image/avif', 'image/webp'],
    // Allowed quality values — must list every value used in <Image quality={n} />.
    qualities: [75, 85],
    // Responsive breakpoints for the srcset.
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

export default nextConfig
