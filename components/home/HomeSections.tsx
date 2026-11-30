import Image from 'next/image'
import Link from 'next/link'
import { aboutProfile } from '@/content/about'
import { papers } from '@/content/papers'
import { site } from '@/content/site'
import {
  getPublishedExperience,
  getPublishedFeaturedProjects,
  getPublishedNonFeaturedProjects,
} from '@/lib/content/queries'
import ProjectCard from '@/components/work/ProjectCard'
import ProjectsSection from '@/components/home/ProjectsSection'
import SectionHeading from '@/components/ui/SectionHeading'
import ResumeLink from '@/components/ui/ResumeLink'

export function Hero() {
  return (
    <section className="hero shell" id="hero">
      <div className="hero__copy">
        <p className="eyebrow"><span className="status-dot" /> Software · AI · Product</p>
        <h1>{site.positioning}</h1>
        <p className="hero__intro">{site.introduction}</p>
        <p className="hero__invitation">{site.invitation}</p>
        <div className="hero__actions">
          <Link className="button button--dark" href="/#featured">Explore my work <span aria-hidden="true">↓</span></Link>
          <ResumeLink className="text-link" />
        </div>
        <div className="hero__underline is-visible" aria-hidden="true" />
      </div>
      <div className="hero__art">
        <div className="hero__headshot" style={{ position: 'relative' }}>
          {site.headshotSrc ? (
            <Image
              src={site.headshotSrc}
              alt={`Portrait of ${site.name}`}
              width={340}
              height={340}
              sizes="(max-width: 760px) 96px, 340px"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              priority
              quality={85}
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
  if (projects.length === 0) return null

  return (
    <section className="section section--featured" id="featured" aria-labelledby="featured-heading">
      <div className="shell">
        <div className="reveal-item">
          <SectionHeading
            id="featured-heading"
            eyebrow="01 / Featured"
            title="Featured"
            description="Four pieces of work across engineering, research, and product."
          />
        </div>
        <div className="featured-grid">
          {projects.map((project, index) => (
            <div key={project.slug} className="reveal-item">
              <ProjectCard project={project} index={index} variant="featured" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ExperienceSnapshot() {
  const entries = getPublishedExperience()
  if (entries.length === 0) return null

  return (
    <section className="section section--experience" id="experience" aria-labelledby="experience-heading">
      <div className="shell">
        <div className="reveal-item">
          <SectionHeading
            id="experience-heading"
            eyebrow="02 / Experience"
            title="Experience"
          />
        </div>
        <ol className="experience-timeline">
          {entries.map((entry) => (
            <li className="experience-row reveal-item" key={entry.id}>
              <div className="experience-row__date">
                {entry.period && <span className="experience-row__period">{entry.period}</span>}
              </div>
              <div className="experience-row__content">
                <div className="experience-row__meta">
                  <span className="type-chip type-chip--project">{entry.chip}</span>
                </div>
                <h3>{entry.title} · {entry.organisation}</h3>
                <p>{entry.summary}</p>
                {entry.projectSlug && (
                  <Link className="text-link" href={`/work/${entry.projectSlug}`}>
                    Read more <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function ProjectsShowcase() {
  const projects = getPublishedNonFeaturedProjects()
  if (projects.length === 0) return null

  return (
    <section className="section section--projects" id="projects" aria-labelledby="projects-heading">
      <div className="shell">
        <div className="reveal-item">
          <SectionHeading
            id="projects-heading"
            eyebrow="03 / Projects"
            title="Projects"
          />
        </div>
        <ProjectsSection projects={projects} />
      </div>
    </section>
  )
}

export function PapersSection() {
  if (papers.length === 0) return null

  return (
    <section className="section section--papers" id="papers" aria-labelledby="papers-heading">
      <div className="shell">
        <div className="reveal-item">
          <SectionHeading
            id="papers-heading"
            eyebrow="04 / Papers"
            title="Papers"
          />
        </div>
        <div className="papers-grid">
          {papers.map((paper) => (
            <article className="paper-card reveal-item" key={paper.id}>
              <span className="type-chip type-chip--project">{paper.chip}</span>
              <h3>{paper.title}</h3>
              <p className="paper-card__status">{paper.statusLine}</p>
              <p className="paper-card__summary">{paper.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AboutPreview() {
  return (
    <section className="section section--about-preview" id="about" aria-labelledby="about-heading">
      <div className="shell about-preview reveal-item">
        <div>
          <p className="eyebrow">05 / About</p>
          <h2 id="about-heading">About</h2>
        </div>
        <div>
          <p className="about-preview__statement">{aboutProfile.preview}</p>
          <Link className="text-link" href="/about">More about me <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}
