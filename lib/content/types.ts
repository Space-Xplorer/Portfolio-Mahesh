export type ProjectSlug = string & { readonly __brand: 'ProjectSlug' }

export type Relationship =
  | 'independent'
  | 'internship'
  | 'team-hackathon'
  | 'collaborative-project'
  | 'client-collaboration'
  | 'research'
  | 'coursework'

export type ProjectCategory = 'software' | 'ai' | 'research' | 'product' | 'design'
export type ProjectFilterTag = 'Software' | 'AI'
export type PublicationStatus = 'published' | 'draft' | 'withheld'
export type EvidenceType =
  | 'verified-artifact'
  | 'source-supported'
  | 'stored-result'
  | 'owner-reported'
  | 'pending-confirmation'
  | 'do-not-publish'

export type EditorialClaim = {
  id: string
  statement: string
  evidenceType: EvidenceType
  sourceNote: string
  context?: string
  approvedForPublic: boolean
}

export type ApprovedLink = {
  label: string
  href: string
  kind: 'repository' | 'demo' | 'paper' | 'related'
}

export type ProjectLinkRecord = ApprovedLink & { approved: boolean }

export type Asset = {
  src: string
  alt: string
  usage: 'hero' | 'diagram' | 'screenshot' | 'artwork'
  aspectRatio?: string
}

export type ProjectSection =
  | { type: 'prose'; id: string; heading: string; body: string; draft?: boolean }
  | { type: 'bullets'; id: string; heading: string; items: string[]; draft?: boolean }
  | {
      type: 'architecture'
      id: string
      heading: string
      asset: Asset
      textAlternative: string
      draft?: boolean
    }
  | {
      type: 'gallery'
      id: string
      heading: string
      images: Asset[]
      draft?: boolean
    }
  | {
      type: 'metric'
      id: string
      heading: string
      value: string
      claimId: string
      draft?: boolean
    }

export type ProjectEvidence = {
  label: string
  href?: string
  note?: string
}

export type ProjectRecord = {
  slug: ProjectSlug
  title: string
  outcome: string
  monogram: string
  chip: string
  draft: boolean
  relationship: Relationship
  categories: ProjectCategory[]
  filterTags?: ProjectFilterTag[]
  status: PublicationStatus
  featured: boolean
  summary: string
  role: string
  draftNote?: string
  teamContext?: string
  period?: string
  stack: string[]
  heroAsset?: Asset
  cardImage?: Asset
  evidence?: ProjectEvidence
  sections: ProjectSection[]
  links: ProjectLinkRecord[]
  claims: EditorialClaim[]
}

export type PublishedSection =
  | Exclude<ProjectSection, { type: 'metric' }>
  | { type: 'metric'; id: string; heading: string; value: string; context: string; draft?: boolean }

export type PublishedProject = Omit<
  ProjectRecord,
  'status' | 'claims' | 'links' | 'sections' | 'filterTags'
> & {
  filterTags: ProjectFilterTag[]
  links: ApprovedLink[]
  claims: Array<{ statement: string; context?: string }>
  sections: PublishedSection[]
}

export type ExperienceRecord = {
  id: string
  organisation: string
  title: string
  chip: string
  draft: boolean
  relationship: Relationship
  period?: string
  summary: string
  contributions: string[]
  projectSlug?: ProjectSlug
  status: PublicationStatus
}

export type PlaygroundRecord = {
  id: string
  title: string
  category: string
  year?: string
  role: string
  intent: string
  asset: Asset
  status: PublicationStatus
}
