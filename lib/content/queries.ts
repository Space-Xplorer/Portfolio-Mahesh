import 'server-only'
import { experience } from '@/content/experience'
import { playgroundItems } from '@/content/playground'
import { projects } from '@/content/projects'
import '@/lib/content/validation'
import type {
  ExperienceRecord,
  PlaygroundRecord,
  ProjectFilterTag,
  ProjectRecord,
  ProjectSlug,
  PublishedProject,
  PublishedSection,
} from '@/lib/content/types'

export function isPreviewDraftsEnabled(): boolean {
  const val = process.env.PREVIEW_DRAFTS?.trim().toLowerCase()
  return Boolean(val && val !== '0' && val !== 'false')
}

function isRecordVisible(record: { status: string; draft?: boolean }): boolean {
  if (record.status === 'withheld') return false
  if (record.draft || record.status === 'draft') {
    return isPreviewDraftsEnabled()
  }
  return record.status === 'published'
}

function deriveFilterTags(record: ProjectRecord): ProjectFilterTag[] {
  if (record.filterTags && record.filterTags.length > 0) return record.filterTags
  const tags: ProjectFilterTag[] = []
  if (record.categories.includes('software')) tags.push('Software')
  if (record.categories.includes('ai')) tags.push('AI')
  return tags
}

function publicProject(record: ProjectRecord): PublishedProject {
  const previewDrafts = isPreviewDraftsEnabled()
  const eligibleClaims = record.claims.filter(
    (claim) =>
      claim.approvedForPublic &&
      !['pending-confirmation', 'do-not-publish'].includes(claim.evidenceType),
  )
  const claims = new Map(eligibleClaims.map((claim) => [claim.id, claim]))

  const sections: PublishedSection[] = []
  for (const section of record.sections) {
    if (section.draft && !previewDrafts) continue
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
        draft: section.draft,
      })
    }
  }

  return {
    slug: record.slug,
    title: record.title,
    outcome: record.outcome,
    monogram: record.monogram,
    chip: record.chip,
    draft: Boolean(record.draft || record.status === 'draft'),
    relationship: record.relationship,
    categories: record.categories,
    filterTags: deriveFilterTags(record),
    featured: record.featured,
    summary: record.summary,
    role: record.role,
    ...(previewDrafts && record.draftNote ? { draftNote: record.draftNote } : {}),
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
  return projects.filter(isRecordVisible)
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
  return experience.filter(isRecordVisible)
}

export function getPublishedPlaygroundItems(): PlaygroundRecord[] {
  return playgroundItems.filter((item) => item.status === 'published')
}
