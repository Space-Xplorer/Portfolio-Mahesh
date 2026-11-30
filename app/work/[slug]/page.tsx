import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import RelationshipLabel from '@/components/work/RelationshipLabel'
import { DraftBanner } from '@/components/ui/DraftBanner'
import FocusHeading from '@/components/ui/FocusHeading'
import { getPublishedProjectBySlug, getPublishedProjects, getRelatedProjects } from '@/lib/content/queries'
import { createPageMetadata } from '@/lib/metadata'

type RouteProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params
  const project = getPublishedProjectBySlug(slug)
  if (!project) return createPageMetadata('Work', 'Selected software and AI engineering case studies.', `/work/${slug}`)
  return createPageMetadata(project.title, project.summary, `/work/${slug}`)
}

export default async function CaseStudyRoute({ params }: RouteProps) {
  const { slug } = await params
  const project = getPublishedProjectBySlug(slug)
  if (!project) notFound()
  const relatedProjects = getRelatedProjects(project.slug, 1)

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="case-study-hero shell">
          {project.draft && <DraftBanner />}
          <Link className="text-link" href={project.featured ? '/#featured' : '/#projects'}>
            ← {project.featured ? 'Featured' : 'Projects'}
          </Link>
          <p className="eyebrow" style={{ marginTop: '2rem' }}>{project.chip}</p>
          <RelationshipLabel relationship={project.relationship} />
          <FocusHeading targetId="page-heading" />
          <h1 id="page-heading" tabIndex={-1}>{project.title}</h1>
          <p className="case-study-hero__outcome">{project.outcome}</p>
          <p>{project.summary}</p>
          {project.draftNote && (
            <div className="draft-callout" role="note">
              <span className="draft-banner__badge">Draft, not published</span>
              <p>{project.draftNote}</p>
            </div>
          )}
          {project.heroAsset && (
            <div className="asset-frame" style={{ aspectRatio: project.heroAsset.aspectRatio ?? '16 / 9', marginTop: '2.5rem', position: 'relative' }}>
              <Image src={project.heroAsset.src} alt={project.heroAsset.alt} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
            </div>
          )}
          <div className="case-study-links">
            {project.links.map((link) => (
              <a className="text-link" key={`${link.kind}-${link.href}`} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>{link.label} <span aria-hidden="true">↗</span></a>
            ))}
            {project.evidence &&
              (project.evidence.href ? (
                <a className="evidence" href={project.evidence.href} target="_blank" rel="noreferrer">{project.evidence.label} <span aria-hidden="true">↗</span></a>
              ) : project.evidence.note ? (
                <>
                  <a className="evidence evidence--pending" aria-disabled="true" tabIndex={-1}>{project.evidence.label}</a>
                  <p className="evidence__note">{project.evidence.note}</p>
                </>
              ) : (
                <p className="evidence evidence--text">{project.evidence.label}</p>
              ))}
          </div>
        </header>
        <div className="case-study-content shell">
          <section className="case-study-section" aria-labelledby="at-a-glance">
            <h2 id="at-a-glance">At a glance</h2>
            <p><strong>My role:</strong> {project.role}</p>
            {project.teamContext && <p><strong>Team context:</strong> {project.teamContext}</p>}
            {project.period && <p><strong>Period:</strong> {project.period}</p>}
            <p><strong>Areas:</strong> {project.categories.join(', ')}</p>
            {project.stack.length > 0 && <p><strong>Tools:</strong> {project.stack.join(', ')}</p>}
          </section>
          {project.sections.map((section) => (
            <section className="case-study-section" id={section.id} key={section.id}>
              {section.draft && <DraftBanner />}
              <h2>{section.heading}</h2>
              {section.type === 'prose' && <p>{section.body}</p>}
              {section.type === 'bullets' && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              {section.type === 'metric' && <div><strong>{section.value}</strong><p>{section.context}</p></div>}
              {section.type === 'architecture' && (
                <>
                  <div className="asset-frame" style={{ aspectRatio: section.asset.aspectRatio ?? '16 / 9', position: 'relative' }}>
                    <Image src={section.asset.src} alt={section.asset.alt} fill sizes="(max-width: 800px) 100vw, 800px" style={{ objectFit: 'contain' }} />
                  </div>
                  <p>{section.textAlternative}</p>
                </>
              )}
              {section.type === 'gallery' && (
                <div className="case-study-gallery">
                  {section.images.map((img, i) => (
                    <div key={img.src} className="case-study-gallery__item asset-frame" style={{ aspectRatio: img.aspectRatio ?? '16 / 9', position: 'relative' }}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px"
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                        loading={i === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
        {relatedProjects.length > 0 && (
          <section className="section section--work" aria-labelledby="next-project-heading">
            <div className="shell">
              <p className="eyebrow">Keep exploring</p>
              <h2 id="next-project-heading">Next case study</h2>
              <Link className="text-link" href={`/work/${relatedProjects[0].slug}`}>{relatedProjects[0].title} <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
