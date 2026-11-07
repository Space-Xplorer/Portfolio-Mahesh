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
  signature: string
  formspreeEndpoint: string
  headshotSrc: string
}

export const site: SiteConfig = {
  name: 'Maheshwar Patnala',
  positioning: 'I build thoughtful software.',
  introduction: 'Software engineer working across AI systems and product engineering.',
  // Paste the approved Google Drive share URL here to enable résumé links site-wide.
  resumeHref: 'https://drive.google.com/file/d/1_GoWtaDqbQWAIrsQD0MtC1e1AOTeWTUc/view?usp=drive_link',
  // [FILL: email address]
  email: '',
  // [FILL: LinkedIn profile URL]
  linkedin: '',
  // [FILL: GitHub profile URL]
  github: '',
  signature: 'Mahesh', // first name shown in the hero signature
  // [FILL: Formspree endpoint URL]
  formspreeEndpoint: '',
  // [FILL: headshot photo]
  headshotSrc: '',
  // Optional canonical override; Vercel's production domain is used automatically.
  origin: '',
  description:
    'Portfolio of Maheshwar Patnala, a software engineer building thoughtful software and AI products.',
} as const

// [FILL: Playground items — add 4-6 real experiments before re-enabling nav and teaser]
export const navigation = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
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
