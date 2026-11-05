import type { PlaygroundRecord } from '@/lib/content/types'

// Add only artwork with confirmed attribution and public-use permission.
export const playgroundItems: PlaygroundRecord[] = [
  {
    id: 'vivlit-keepsake',
    title: 'A digital keepsake',
    category: 'Product interface',
    role: 'Collaborative product exploration',
    intent: 'An early landing-page direction for Vivlit, exploring a warm, simple way to introduce a shared memory jar. The illustration uses synthetic keepsake shapes.',
    asset: {
      src: '/playground/vivlit-keepsake.png',
      alt: 'Vivlit concept landing page with the headline “Fill a jar with love” and a simple illustrated memory jar.',
      usage: 'artwork',
      aspectRatio: '16 / 9',
    },
    status: 'published',
  },
]
