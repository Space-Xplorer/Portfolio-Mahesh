import Link from 'next/link'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="not-found shell">
        <p className="eyebrow">404 / Not found</p>
        <h1>This page isn’t here.</h1>
        <Link className="text-link" href="/">Back to the homepage <span aria-hidden="true">→</span></Link>
      </main>
      <SiteFooter />
    </>
  )
}
