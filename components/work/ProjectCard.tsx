import Image from 'next/image'
import Link from 'next/link'
import type { PublishedProject } from '@/lib/content/types'

export default function ProjectCard({
  project,
  index,
  priority = false,
  variant = 'featured',
}: {
  project: PublishedProject
  index: number
  priority?: boolean
  variant?: 'featured' | 'project'
}) {
  const shouldPrioritize = priority || index < 2
  const isFeatured = variant === 'featured'

  return (
    <article className={`project-card project-card--${variant}`}>
      {project.cardImage && (
        <div className="project-card__visual">
          <Image
            src={project.cardImage.src}
            alt={project.cardImage.alt}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            style={{ objectFit: 'cover', objectPosition: 'top' }}
            loading={shouldPrioritize ? 'eager' : 'lazy'}
            priority={shouldPrioritize}
          />
        </div>
      )}
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className={`type-chip type-chip--${variant}`}>{project.chip}</span>
          {project.draft && <span className="draft-pill">Draft, not published</span>}
        </div>
        <h3>
          <Link href={`/work/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className={isFeatured ? 'project-card__summary--featured' : 'project-card__summary'}>
          {project.summary}
        </p>
        {!isFeatured && project.filterTags.length > 0 && (
          <ul className="tag-list" aria-label="Project areas">
            {project.filterTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <Link className="text-link project-card__cta" href={`/work/${project.slug}`}>
          {isFeatured ? 'Read the full story' : 'Read more'} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}
