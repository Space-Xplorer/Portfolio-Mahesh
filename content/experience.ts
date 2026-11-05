import type { ExperienceRecord } from '@/lib/content/types'

export const experience: ExperienceRecord[] = [
  {
    id: 'orbimesh-internship',
    organisation: 'Ashritha Annadata · Orbimesh',
    title: 'AI Engineering Intern',
    relationship: 'internship',
    period: 'August 2025 – June 2026',
    summary: 'Contributed to an AI task-orchestration product that evolved into a local Electron AI workspace.',
    contributions: [
      'Connected task-creation and parsing workflows and worked across agent and integration experiences.',
      'Tested and debugged the product throughout development, including final integration testing.',
      'Built the Electron application for the product’s later local-workspace direction.',
    ],
    projectSlug: 'orbimesh' as ExperienceRecord['projectSlug'],
    status: 'published',
  },
  {
    id: 'lynk-internship',
    organisation: 'Lynk',
    title: 'Backend Developer Intern',
    relationship: 'internship',
    period: 'Approximately May–July 2025',
    summary: 'Built backend functionality and coordinated with the team during development of the site.',
    contributions: [
      'Worked on backend development for the internship project.',
      'Coordinated with teammates during implementation.',
    ],
    status: 'published',
  },
  {
    id: 'wildfire-research',
    organisation: 'Onboard Wildfire Detection',
    title: 'Independent Research & Engineering',
    relationship: 'research',
    summary: 'Led conception, planning, and technical development of a thermal wildfire-detection prototype with collaborators.',
    contributions: [
      'Developed training, inference, physical-gating, and edge-export components.',
      'Worked with collaborators; no paper acceptance or deployment claim is made.',
    ],
    projectSlug: 'wildfire-detection' as ExperienceRecord['projectSlug'],
    status: 'published',
  },
  {
    id: 'ey-techathon',
    organisation: 'EY Techathon · RFP Orchestrator',
    title: 'Team Project Lead',
    relationship: 'team-hackathon',
    summary: 'Led product ideation and team coordination for a human-reviewed RFP workflow prototype.',
    contributions: [
      'Divided work across the team and drove component integration.',
      'Helped shape a workflow combining document extraction, requirement analysis, and human review.',
    ],
    projectSlug: 'ey-rfp-orchestrator' as ExperienceRecord['projectSlug'],
    status: 'published',
  },
  {
    id: 'convergence-ctf',
    organisation: 'GDGC · Convergence CTF',
    title: 'Collaborative Platform Contributor',
    relationship: 'collaborative-project',
    period: 'November 2025',
    summary: 'Contributed to a collaborative platform used for the Convergence CTF event.',
    contributions: [
      'Worked across gameplay features, room progression, and challenge or admin functionality.',
      'Contributed to integration and deployment configuration with the project team.',
    ],
    status: 'published',
  },
  {
    id: 'erimuga-client-work',
    organisation: 'EriMuga',
    title: 'Full-stack Product Collaborator',
    relationship: 'client-collaboration',
    summary: 'Worked with a friend on a client product, with contributions shared broadly across the build.',
    contributions: [
      'Contributed across commerce, catalogue, and order-related flows.',
      'Helped implement backend business logic including server-side price recomputation.',
    ],
    projectSlug: 'erimuga' as ExperienceRecord['projectSlug'],
    status: 'published',
  },
]
