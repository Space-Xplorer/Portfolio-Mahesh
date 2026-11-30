import { ImageResponse } from 'next/og'
import { site } from '@/content/site'
import { theme } from '@/lib/theme'

export const alt =
  'Maheshwar Patnala: software engineer working across AI systems, research and product ideas'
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 980 }}>
          <div style={{ display: 'flex', fontSize: 64, lineHeight: 1.05, letterSpacing: -2 }}>
            {site.name}
          </div>
          <div style={{ display: 'flex', fontSize: 32, lineHeight: 1.3, color: theme.muted }}>
            {site.introduction}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: theme.muted, fontSize: 20 }}>
          <span>Software · AI · Product</span>
          <span>Selected work</span>
        </div>
      </div>
    ),
    size,
  )
}
