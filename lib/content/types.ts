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
  | { type: 'prose'; id: string; heading: string; body: string }
  | { type: 'bullets'; id: string; heading: string; items: string[] }
  | {
      type: 'architecture'
      id: string
      heading: string
      asset: Asset
      textAlternative: string
    }
  | {
      type: 'gallery'
      id: string
      heading: string
      images: Asset[]
    }
  | {
      type: 'metric'
      id: string
      heading: string
      value: string
      claimId: string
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
  relationship: Relationship
  categories: ProjectCategory[]
  status: PublicationStatus
  featured: boolean
  summary: string
  role: string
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
  | { type: 'metric'; id: string; heading: string; value: string; context: string }

export type PublishedProject = Omit<
  ProjectRecord,
  'status' | 'claims' | 'links' | 'sections'
> & {
  links: ApprovedLink[]
  claims: Array<{ statement: string; context?: string }>
  sections: PublishedSection[]
}

export type ExperienceRecord = {
  id: string
  organisation: string
  title: string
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
