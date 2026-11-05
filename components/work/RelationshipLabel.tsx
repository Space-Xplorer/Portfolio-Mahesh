import type { Relationship } from '@/lib/content/types'

const labels: Record<Relationship, string> = {
  independent: 'Independent project',
  internship: 'Internship contribution',
  'team-hackathon': 'Team hackathon',
  'collaborative-project': 'Collaborative project',
  'client-collaboration': 'Client collaboration',
  research: 'Independent research',
  coursework: 'Coursework',
}

export default function RelationshipLabel({ relationship }: { relationship: Relationship }) {
  return <span className="relationship-label">{labels[relationship]}</span>
}
