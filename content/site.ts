type SiteConfig = {
  name: string
  positioning: string
  introduction: string
  invitation: string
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
  positioning: 'Maheshwar Patnala',
  introduction: 'Software engineer working across AI systems, research and product ideas.',
  invitation: "Explore what I've built, how it evolved, and my part in it.",
  // Resume link is read from NEXT_PUBLIC_RESUME_URL env variable so it can be updated
  // without a code change. Set it in .env.local or in Vercel environment variables.
  // Fallback to the last known URL if the env variable is not set.
  resumeHref:
    process.env.NEXT_PUBLIC_RESUME_URL ||
    'https://drive.google.com/file/d/1T_viiWBoKZz6Vvoo-yunogA1lOzlBP-h/view?usp=sharing',
  // [FILL: email address]
  email: '',
  // [FILL: LinkedIn profile URL]
  linkedin: '',
  // [FILL: GitHub profile URL]
  github: '',
  signature: 'Maheshwar', // signature shown in the hero (Imperial Script)
  // Formspree endpoint — read from env, fallback to .env value
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_URL || 'https://formspree.io/f/mvzywlje',
  // Headshot photo — ME.jpg is in public/ root
  headshotSrc: '/ME.jpg',
  // Optional canonical override; Vercel's production domain is used automatically.
  origin: '',
  description:
    'Portfolio of Maheshwar Patnala: software engineer working across AI systems, research and product ideas.',
} as const

// [FILL: Playground items — add 4-6 real experiments before re-enabling nav and teaser]
export const navigation = [
  { label: 'Featured', href: '/#featured' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Papers', href: '/#papers' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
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
