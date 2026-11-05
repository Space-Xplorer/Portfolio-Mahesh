import type { Metadata } from 'next'
import Image from 'next/image'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import SectionHeading from '@/components/ui/SectionHeading'
import { getPublishedPlaygroundItems } from '@/lib/content/queries'
import { createPageMetadata } from '@/lib/metadata'

export const metadata: Metadata = createPageMetadata('Playground', 'Selected visual experiments, design work and interaction studies.', '/playground')

export default function PlaygroundPage() {
  const items = getPublishedPlaygroundItems()
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="page-intro shell">
          <p className="eyebrow">Playground / Selected explorations</p>
          <h1>A place for ideas to take shape.</h1>
          <p className="page-intro__copy">A curated collection of visual experiments, design work and interaction studies.</p>
        </header>
        <section className="page-body shell">
          <SectionHeading eyebrow="Selected work" title="Making room for the visual side." />
          {items.length ? (
            <div className="artwork-grid">
              {items.map((item) => (
                <article className="artwork-item" key={item.id}>
                  <div className="artwork-item__image" style={{ aspectRatio: item.asset.aspectRatio ?? '4 / 3' }}>
                    <Image src={item.asset.src} alt={item.asset.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                  </div>
                  <div className="artwork-item__caption"><h2>{item.title}</h2><p>{item.category}{item.year ? ` · ${item.year}` : ''} · {item.role}</p><p>{item.intent}</p></div>
                </article>
              ))}
            </div>
          ) : <p className="editorial-note">No visual work has cleared publication yet.</p>}
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
