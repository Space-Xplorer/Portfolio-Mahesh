import type { Metadata } from 'next'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import SectionHeading from '@/components/ui/SectionHeading'
import { aboutProfile } from '@/content/about'
import { site } from '@/content/site'
import { createPageMetadata } from '@/lib/metadata'
import ResumeLink from '@/components/ui/ResumeLink'

export const metadata: Metadata = createPageMetadata('About', `About ${site.name} and the work he is interested in building.`, '/about')

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="page-intro shell">
          <p className="eyebrow">About</p>
          <h1>{aboutProfile.pageTitle}</h1>
          <p className="page-intro__copy">{site.positioning} {aboutProfile.introduction}</p>
        </header>
        <section className="page-body shell">
          <SectionHeading eyebrow="How I think about the work" title="Useful first. Thoughtful throughout." />
          <div className="case-study-section">
            <p>My interests sit across software engineering, AI systems, research and product experience. I value clear technical reasoning, honest evaluation, and interfaces that help people understand what a system is doing.</p>
            <p>{aboutProfile.approach}</p>
            {aboutProfile.education && (
              <section className="profile-detail" aria-labelledby="education-heading">
                <h2 id="education-heading">Education</h2>
                <p><strong>{aboutProfile.education.degree} · {aboutProfile.education.specialization}</strong></p>
                <p>{aboutProfile.education.institution}{aboutProfile.education.graduation ? ` · ${aboutProfile.education.graduation}` : ''}</p>
              </section>
            )}
            {aboutProfile.interests.length > 0 && (
              <section className="profile-detail" aria-labelledby="interests-heading">
                <h2 id="interests-heading">Interests</h2>
                <ul>{aboutProfile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
              </section>
            )}
            {(site.resumeHref || site.email) && (
              <div className="case-study-links">
                <ResumeLink className="button button--dark" />
                {site.email && <a className="text-link" href={`mailto:${site.email}`}>Get in touch <span aria-hidden="true">↗</span></a>}
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
