type SiteConfig = {
  name: string
  positioning: string
  introduction: string
  resumeHref: string
  email: string
  linkedin: string
  github: string
  origin: string
  description: string
  portraitSrc: string
}

export const site: SiteConfig = {
  name: 'Maheshwar Patnala',
  positioning: 'I build thoughtful software.',
  introduction: 'Software engineer working across AI systems and product engineering.',
  // Paste the approved Google Drive share URL here to enable résumé links site-wide.
  resumeHref: 'https://drive.google.com/file/d/1_GoWtaDqbQWAIrsQD0MtC1e1AOTeWTUc/view?usp=drive_link',
  email: '',
  linkedin: '',
  github: '',
  portraitSrc: '/portrait.jpg',
  // Optional canonical override; Vercel's production domain is used automatically.
  origin: '',
  description:
    'Portfolio of Maheshwar Patnala, a software engineer building thoughtful software and AI products.',
} as const

export const navigation = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Playground', href: '/playground' },
  { label: 'About', href: '/about' },
] as const

export const capabilityGroups = [
  {
    title: 'Software engineering',
    description: 'APIs, backend systems, product interfaces and reliable delivery.',
  },
  {
    title: 'AI engineering',
    description: 'Applied machine learning, model workflows and evaluation.',
  },
  {
    title: 'Product practice',
    description: 'Problem framing, integration, interaction design and iteration.',
  },
] as const
