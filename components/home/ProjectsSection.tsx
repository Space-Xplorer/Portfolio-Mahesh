'use client'

import { useState } from 'react'
import type { ProjectFilterTag, PublishedProject } from '@/lib/content/types'
import ProjectCard from '@/components/work/ProjectCard'

const FILTERS: Array<'All' | ProjectFilterTag> = ['All', 'Software', 'AI']

export default function ProjectsSection({ projects }: { projects: PublishedProject[] }) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectFilterTag>('All')

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.filterTags.includes(activeFilter))

  return (
    <div className="projects-filter-wrap">
      <div className="projects-filter__bar" role="group" aria-label="Filter projects by area">
        <div className="projects-filter__chips">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                className={`filter-chip${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
              >
                {isSelected && <span className="filter-chip__mark" aria-hidden="true">✓ </span>}
                {filter}
              </button>
            )
          })}
        </div>
        <p className="projects-filter__count" aria-live="polite" aria-atomic="true">
          Showing {filtered.length} of {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
        </p>
      </div>
      <div className="projects-grid">
        {filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} variant="project" />
        ))}
      </div>
    </div>
  )
}
