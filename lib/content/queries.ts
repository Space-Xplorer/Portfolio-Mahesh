import 'server-only'
import { experience } from '@/content/experience'
import { playgroundItems } from '@/content/playground'
import { projects } from '@/content/projects'
import '@/lib/content/validation'
import type {
  ExperienceRecord,
  PlaygroundRecord,
  ProjectRecord,
  ProjectSlug,
  PublishedProject,
  PublishedSection,
} from '@/lib/content/types'

function publicProject(record: ProjectRecord): PublishedProject {
  const eligibleClaims = record.claims.filter(
    (claim) =>
      claim.approvedForPublic &&
      !['pending-confirmation', 'do-not-publish'].includes(claim.evidenceType),
  )
  const claims = new Map(eligibleClaims.map((claim) => [claim.id, claim]))

  const sections: PublishedSection[] = []
  for (const section of record.sections) {
    if (section.type !== 'metric') {
      sections.push(section)
      continue
    }
    const claim = claims.get(section.claimId)
    if (claim?.context) {
      sections.push({
        type: 'metric',
        id: section.id,
        heading: section.heading,
        value: section.value,
        context: claim.context,
      })
    }
  }

  return {
    slug: record.slug,
    title: record.title,
    outcome: record.outcome,
    monogram: record.monogram,
    relationship: record.relationship,
    categories: record.categories,
    featured: record.featured,
    summary: record.summary,
    role: record.role,
    teamContext: record.teamContext,
    period: record.period,
    stack: record.stack,
    heroAsset: record.heroAsset,
    cardImage: record.cardImage,
    evidence: record.evidence,
    sections,
    links: record.links
      .filter((link) => link.approved)
      .map((link) => ({ label: link.label, href: link.href, kind: link.kind })),
    claims: getPublicClaims(record),
  }
}

export function getPublicClaims(
  project: ProjectRecord,
): Array<{ statement: string; context?: string }> {
  return project.claims
    .filter(
      (claim) =>
        claim.approvedForPublic &&
        !['pending-confirmation', 'do-not-publish'].includes(claim.evidenceType),
    )
    .map(({ statement, context }) => ({ statement, context }))
}

function publishedProjects() {
  return projects.filter((project) => project.status === 'published')
}

export function getPublishedProjects(): PublishedProject[] {
  return publishedProjects().map(publicProject)
}

export function getPublishedFeaturedProjects(): PublishedProject[] {
  return publishedProjects().filter((project) => project.featured).map(publicProject)
}

export function getPublishedNonFeaturedProjects(): PublishedProject[] {
  return publishedProjects()
    .filter((project) => !project.featured)
    .map(publicProject)
}

export function getPublishedProjectBySlug(slug: string): PublishedProject | null {
  const project = publishedProjects().find((candidate) => candidate.slug === slug)
  return project ? publicProject(project) : null
}

export function getRelatedProjects(
  currentSlug: ProjectSlug,
  limit: number,
): PublishedProject[] {
  return publishedProjects()
    .filter((project) => project.slug !== currentSlug)
    .slice(0, limit)
    .map(publicProject)
}

export function getPublishedExperience(): ExperienceRecord[] {
  return experience.filter((item) => item.status === 'published')
}

export function getPublishedPlaygroundItems(): PlaygroundRecord[] {
  return playgroundItems.filter((item) => item.status === 'published')
}
