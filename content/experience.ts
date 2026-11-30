import type { ExperienceRecord } from '@/lib/content/types'

export const experience: ExperienceRecord[] = [
  {
    id: 'research-internship',
    organisation: 'VNRVJIET',
    title: 'Research Intern',
    chip: 'Research internship',
    draft: false,
    relationship: 'research',
    period: 'Ongoing',
    summary:
      'Research Intern, VNRVJIET, on a DRDO-funded project (DIA-CoE, IIT Hyderabad). Ongoing research in image processing and computer vision.',
    contributions: [],
    projectSlug: 'research-internship' as ExperienceRecord['projectSlug'],
    status: 'published',
  },
  {
    id: 'orbimesh-internship',
    organisation: 'Orbimesh',
    title: 'AI Engineering Intern',
    chip: 'Internship',
    draft: false,
    relationship: 'internship',
    period: 'Aug 2025 – June 2026',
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
    organisation: 'LYNK',
    title: 'Backend Developer Intern',
    chip: 'Internship',
    draft: false,
    relationship: 'internship',
    period: 'Apr 2025 – Aug 2025',
    summary: 'Built backend functionality and coordinated with the team during development of the site.',
    contributions: [
      'Worked on backend development for the internship project.',
      'Coordinated with teammates during implementation.',
    ],
    status: 'published',
  },
]
