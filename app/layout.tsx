import { Outfit, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { createPageMetadata } from '@/lib/metadata'
import { site } from '@/content/site'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
})

const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dancing',
  display: 'swap',
})

export const metadata = createPageMetadata(site.name, site.description)

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dancing.variable}`}>
      {/* suppressHydrationWarning: browser extensions (e.g. smart converters) inject attributes
          onto <body> after SSR, causing a benign hydration mismatch. This suppresses that warning
          without affecting any application behaviour. */}
      <body suppressHydrationWarning>
        {children}
        {/* Vercel Analytics — privacy-friendly, cookie-free visitor tracking */}
        <Analytics />
        {/* Vercel Speed Insights — Core Web Vitals monitoring */}
        <SpeedInsights />
      </body>
    </html>
  )
}
