import Link from 'next/link'
import { getPublishedNonFeaturedProjects } from '@/lib/content/queries'

export default function MoreWork() {
  const projects = getPublishedNonFeaturedProjects()
  if (projects.length === 0) return null

  return (
    <section className="section more-work" aria-labelledby="more-work-heading">
      <div className="shell">
        <h2 id="more-work-heading">More case studies</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/work/${project.slug}`}>
                <span className="more-work__title">{project.title}</span>
                <span className="more-work__outcome">{project.outcome}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
