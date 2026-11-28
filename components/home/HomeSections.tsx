import Link from 'next/link'
import { aboutProfile } from '@/content/about'
import { capabilityGroups, site } from '@/content/site'
import { getPublishedExperience, getPublishedFeaturedProjects } from '@/lib/content/queries'
import ProjectCard from '@/components/work/ProjectCard'
import RelationshipLabel from '@/components/work/RelationshipLabel'
import SectionHeading from '@/components/ui/SectionHeading'
import ResumeLink from '@/components/ui/ResumeLink'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="hero shell" id="hero">
      <div className="hero__copy">
        <span className="hero__signature">{site.signature}</span>
        <p className="eyebrow"><span className="status-dot" /> Software · AI · Product</p>
        <h1>{site.positioning}</h1>
        <p className="hero__intro">{site.introduction}</p>
        <div className="hero__actions">
          <Link className="button button--dark" href="/#work">Explore my work <span aria-hidden="true">↓</span></Link>
          <ResumeLink className="text-link" />
        </div>
        <div className="hero__underline is-visible" aria-hidden="true" />
      </div>
      <div className="hero__art">
        <div className="hero__headshot">
          {site.headshotSrc ? (
            <Image
              src={site.headshotSrc}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              quality={85}
              sizes="(max-width: 760px) 72vw, 280px"
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
            />
          ) : (
            <span className="hero__headshot-initials">MP</span>
          )}
        </div>
      </div>
    </section>
  )
}

export function SelectedWork() {
  const projects = getPublishedFeaturedProjects()
  return (
    <section className="section section--work" id="work">
      <div className="shell">
        <SectionHeading eyebrow="01 / Selected work" title="Built with intent." description="A curated selection of software and AI work, with the decisions and details behind each project." />
        {projects.length > 0 ? (
          <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        ) : (
          <p className="editorial-note">No case studies have cleared publication yet.</p>
        )}
      </div>
    </section>
  )
}

export function CapabilityStrip() {
  return (
    <section className="section section--capabilities" id="capabilities" aria-labelledby="capabilities-heading">
      <div className="shell capabilities-layout">
        <div><p className="eyebrow">02 / Practice</p><h2 id="capabilities-heading">A systems mindset,<br />with a product eye.</h2></div>
        <div className="capability-list">
          {capabilityGroups.map((group, index) => (
            <article className="capability-item" key={group.title}>
              <span className="capability-item__index">0{index + 1}</span>
              <div><h3>{group.title}</h3><p>{group.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ExperienceSnapshot() {
  const entries = getPublishedExperience()
  return (
    <section className="section section--experience" id="experience">
      <div className="shell">
        <SectionHeading eyebrow="03 / Experience" title="Learning by building, together." description="Internships, research and collaborative work, presented with clear roles and contribution boundaries." />
        {entries.length > 0 ? (
          <div className="experience-list">
            {entries.map((entry) => (
              <article className="experience-row" key={entry.id}>
                <div><RelationshipLabel relationship={entry.relationship} /><h3>{entry.organisation}</h3></div>
                <div>
                  <p className="experience-row__title">{entry.title}{entry.period ? ` · ${entry.period}` : ''}</p>
                  <p>{entry.summary}</p>
                  {entry.contributions.length > 0 && <ul>{entry.contributions.map((item) => <li key={item}>{item}</li>)}</ul>}
                </div>
                {entry.projectSlug && <Link className="text-link" href={`/work/${entry.projectSlug}`}>Related work →</Link>}
              </article>
            ))}
          </div>
        ) : <p className="editorial-note">Experience entries will appear here after role details and contributions are confirmed.</p>}
      </div>
    </section>
  )
}

export function AboutPreview() {
  return (
    <section className="section section--about-preview">
      <div className="shell about-preview">
        <p className="eyebrow">04 / A little about me</p>
        <p className="about-preview__statement">{aboutProfile.preview}</p>
        <Link className="text-link" href="/about">More about me <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  )
}
