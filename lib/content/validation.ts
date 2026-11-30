import 'server-only'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { experience } from '@/content/experience'
import { playgroundItems } from '@/content/playground'
import { projects } from '@/content/projects'
import { site } from '@/content/site'
import { homeStats } from '@/content/stats'
import type { Asset, ProjectRecord } from '@/lib/content/types'

const forbiddenText = /(?:TODO|FIXME|example\.com|your[- ]?(?:name|email|url))/i

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid portfolio content: ${message}`)
}

function validateAsset(asset: Asset | undefined, owner: string) {
  if (!asset) return
  assert(
    /^\/(projects|playground|Projects-Screenshots)\/[a-zA-Z0-9_./-]+$/.test(asset.src) && !asset.src.includes('..'),
    `${owner} asset must be an approved path under /projects, /playground, or /Projects-Screenshots`,
  )
  assert(Boolean(asset.alt.trim()), `${owner} asset requires alt text`)
  if (asset.aspectRatio) {
    assert(/^\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?$/.test(asset.aspectRatio), `${owner} asset has an invalid aspect ratio`)
  }
  assert(existsSync(resolve(process.cwd(), 'public', asset.src.slice(1))), `${owner} asset does not exist: ${asset.src}`)
}

function validateProject(project: ProjectRecord) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug), `invalid project slug "${project.slug}"`)
  for (const field of [project.title, project.outcome, project.summary, project.role, project.chip]) {
    assert(Boolean(field.trim()) && !forbiddenText.test(field), `${project.slug} has missing or placeholder copy`)
  }
  assert(/^[A-Z][A-Za-z]?$/.test(project.monogram), `${project.slug} monogram must be one or two letters starting with an uppercase letter`)
  assert(project.categories.length > 0, `${project.slug} needs at least one category`)
  validateAsset(project.heroAsset, project.slug)
  validateAsset(project.cardImage, project.slug)
  if (project.evidence) {
    assert(Boolean(project.evidence.label.trim()) && !forbiddenText.test(project.evidence.label), `${project.slug} has a missing or placeholder evidence label`)
    if (project.evidence.href) {
      assert(project.evidence.href.startsWith('https://') && !forbiddenText.test(project.evidence.href), `${project.slug} evidence href must be an HTTPS URL and not a placeholder`)
    }
  }

  const claimIds = new Set(project.claims.map((claim) => claim.id))
  assert(claimIds.size === project.claims.length, `${project.slug} has duplicate claim ids`)
  for (const claim of project.claims) {
    assert(Boolean(claim.sourceNote.trim()), `${project.slug} claim "${claim.id}" needs internal provenance`)
    if (claim.approvedForPublic && /\d/.test(claim.statement)) {
      assert(Boolean(claim.context?.trim()), `${project.slug} numerical claim "${claim.id}" needs public context`)
    }
  }

  for (const section of project.sections) {
    assert(Boolean(section.id.trim()) && Boolean(section.heading.trim()), `${project.slug} has an unnamed section`)
    if (section.type === 'metric') {
      assert(claimIds.has(section.claimId), `${project.slug} metric references missing claim "${section.claimId}"`)
      if (project.status === 'published') {
        const claim = project.claims.find((candidate) => candidate.id === section.claimId)
        assert(Boolean(claim?.approvedForPublic && claim.context?.trim()), `${project.slug} metric "${section.id}" needs an approved claim and context`)
        assert(!['pending-confirmation', 'do-not-publish'].includes(claim?.evidenceType ?? ''), `${project.slug} metric "${section.id}" is not publishable`)
      }
    }
    if (section.type === 'architecture') validateAsset(section.asset, `${project.slug}/${section.id}`)
    if (section.type === 'gallery') {
      assert(section.images.length > 0, `${project.slug} gallery "${section.id}" needs at least one image`)
      section.images.forEach((img, i) => validateAsset(img, `${project.slug}/${section.id}[${i}]`))
    }
  }

  for (const link of project.links) {
    assert(Boolean(link.label.trim()) && !forbiddenText.test(link.label), `${project.slug} has a missing or placeholder link label`)
    assert(!forbiddenText.test(link.href), `${project.slug} link contains a placeholder destination`)
    assert(link.href.startsWith('/') || link.href.startsWith('https://'), `${project.slug} links must be internal paths or HTTPS`)
    assert(link.href !== '/' && link.href !== '#', `${project.slug} has a non-destination link`)
    if (link.approved && link.href.startsWith('/work/')) {
      const targetSlug = link.href.slice('/work/'.length).replace(/\/$/, '')
      assert(projects.some((candidate) => candidate.slug === targetSlug && candidate.status === 'published'), `${project.slug} links to an unpublished case study`)
    }
  }
  if (project.status === 'published') {
    assert(project.sections.length > 0, `${project.slug} is published without case-study sections`)
    assert(project.role.length > 0 && project.summary.length > 0, `${project.slug} is missing public attribution or summary`)
    const legacyHeadings = [
      'the problem',
      'constraints',
      'my contribution',
      'engineering decisions',
      'implementation',
      'validation',
      'results',
      'limitations',
    ]
    const structuredHeadings = [
      'the problem',
      'my role',
      'what i built or decided',
      'what happened',
    ]
    const sectionHeadings = project.sections
      .filter((section) => !section.draft)
      .map((section) => section.heading.trim().toLowerCase())
    const orderedLegacy = sectionHeadings.filter((heading) => legacyHeadings.includes(heading))
    const isLegacyOrder =
      orderedLegacy.length === legacyHeadings.length &&
      orderedLegacy.every((heading, index) => heading === legacyHeadings[index])
    const orderedStructured = sectionHeadings.filter((heading) => structuredHeadings.includes(heading))
    const isStructuredOrder =
      orderedStructured.length > 0 &&
      orderedStructured.every((heading, index) => {
        const prevIndex = index === 0 ? -1 : structuredHeadings.indexOf(orderedStructured[index - 1])
        return structuredHeadings.indexOf(heading) > prevIndex
      })
    assert(isLegacyOrder || isStructuredOrder, `${project.slug} case-study sections are missing or out of order: ${sectionHeadings.join(' → ')}`)
  }
}

export function validateEditorialContent() {
  if (site.resumeHref) {
    let resumeUrl: URL | undefined
    try {
      resumeUrl = new URL(site.resumeHref)
    } catch {
      assert(false, 'résumé destination must be an HTTPS Google Drive or Docs share URL')
    }
    assert(resumeUrl?.protocol === 'https:', 'résumé destination must use HTTPS')
    assert(
      resumeUrl.hostname === 'drive.google.com' || resumeUrl.hostname === 'docs.google.com',
      'résumé destination must use drive.google.com or docs.google.com',
    )
    const hasDriveFileId = /^\/file\/d\/[^/]+(?:\/|$)/.test(resumeUrl.pathname) || resumeUrl.searchParams.has('id')
    const hasDocsFileId = /^\/(?:document|spreadsheets|presentation)\/d\/[^/]+(?:\/|$)/.test(resumeUrl.pathname)
    assert(hasDriveFileId || hasDocsFileId, 'résumé link must identify a shared Drive file or Google document')
  }
  if (site.origin) {
    let parsedOrigin: URL | undefined
    try {
      parsedOrigin = new URL(site.origin)
    } catch {
      assert(false, 'site origin must be a valid HTTPS URL')
    }
    assert(parsedOrigin?.protocol === 'https:', 'site origin must use HTTPS')
  }
  if (site.email) assert(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email), 'contact email is invalid')
  for (const [label, url] of [['LinkedIn', site.linkedin], ['GitHub', site.github]] as const) {
    if (!url) continue
    let parsedUrl: URL | undefined
    try {
      parsedUrl = new URL(url)
    } catch {
      assert(false, `${label} destination must be a valid HTTPS URL`)
    }
    assert(parsedUrl?.protocol === 'https:', `${label} destination must use HTTPS`)
  }

  assert(Boolean(site.signature.trim()), 'site signature is required')
  if (site.formspreeEndpoint) {
    assert(site.formspreeEndpoint.startsWith('https://'), 'Formspree endpoint must be an HTTPS URL')
  }
  if (site.headshotSrc) {
    assert(/^\/[a-zA-Z0-9_./-]+$/.test(site.headshotSrc) && !site.headshotSrc.includes('..'), 'headshot source must be an approved public path')
    assert(existsSync(resolve(process.cwd(), 'public', site.headshotSrc.slice(1))), `headshot asset does not exist: ${site.headshotSrc}`)
  }

  for (const stat of homeStats) {
    assert(Boolean(stat.value.trim()) && Boolean(stat.label.trim()), 'homeStats entry needs a non-empty value and label')
    assert(typeof stat.enabled === 'boolean', 'homeStats entry needs an enabled boolean')
  }

  const slugs = new Set(projects.map((project) => project.slug))
  assert(slugs.size === projects.length, 'duplicate project slug')
  projects.forEach(validateProject)

  const experienceIds = new Set(experience.map((item) => item.id))
  assert(experienceIds.size === experience.length, 'duplicate experience id')
  for (const item of experience) {
    assert(Boolean(item.id && item.organisation && item.title && item.summary), `incomplete experience "${item.id}"`)
    assert(![item.organisation, item.title, item.summary].some((value) => forbiddenText.test(value)), `${item.id} has placeholder copy`)
    if (item.status === 'published') {
      assert(item.contributions.length <= 4, `${item.id} has too many contribution bullets`)
      if (item.projectSlug) {
        assert(projects.some((project) => project.slug === item.projectSlug && project.status === 'published'), `${item.id} links to an unpublished case study`)
      }
    }
  }

  const artworkIds = new Set(playgroundItems.map((item) => item.id))
  assert(artworkIds.size === playgroundItems.length, 'duplicate Playground item id')
  for (const item of playgroundItems) {
    assert(Boolean(item.id && item.title && item.category && item.role && item.intent), `incomplete Playground item "${item.id}"`)
    assert(![item.title, item.role, item.intent].some((value) => forbiddenText.test(value)), `${item.id} has placeholder copy`)
    assert(Boolean(item.asset.aspectRatio), `${item.id} artwork needs an aspect ratio`)
    // Only validate that the asset file exists for published items; draft/withheld items may not have their assets yet.
    if (item.status === 'published') {
      validateAsset(item.asset, item.id)
    }
  }
}

validateEditorialContent()
