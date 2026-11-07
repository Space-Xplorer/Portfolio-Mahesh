import Image from 'next/image'
import Link from 'next/link'
import type { PublishedProject } from '@/lib/content/types'
import RelationshipLabel from '@/components/work/RelationshipLabel'

export default function ProjectCard({ project }: { project: PublishedProject; index: number }) {
  return (
    <article className="project-card">
      <div className="project-card__visual" aria-hidden="true">
        {project.cardImage ? (
          <Image src={project.cardImage.src} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
        ) : (
          <span className="project-card__monogram">{project.monogram}</span>
        )}
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <RelationshipLabel relationship={project.relationship} />
          {project.period && <span>{project.period}</span>}
        </div>
        <h3><Link href={`/work/${project.slug}`}>{project.title}<span aria-hidden="true"> ↗</span></Link></h3>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label="Project areas">
          {project.categories.map((category) => <li key={category}>{category}</li>)}
        </ul>
        <Link className="text-link" href={`/work/${project.slug}`}>View case study <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  )
}
