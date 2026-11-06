import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { theme } from '@/lib/theme'

export const alt = 'Maheshwar Patnala — software engineer building thoughtful software and AI products'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: theme.canvas,
          color: theme.ink,
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: theme.accent, fontSize: 22, letterSpacing: 5, textTransform: 'uppercase' }}>
          {site.name}
        </div>
        <div style={{ display: 'flex', maxWidth: 980, fontSize: 68, lineHeight: 1.05, letterSpacing: -3 }}>
          {site.positioning}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.muted, fontSize: 20 }}>
          <span>Software engineering · AI systems · Product practice</span>
          <span>Selected work / Software × AI</span>
        </div>
      </div>
    ),
    size,
  )
}
