import { createPageMetadata } from '@/lib/metadata'
import { site } from '@/content/site'
import './globals.css'

export const metadata = createPageMetadata(site.name, site.description)

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
