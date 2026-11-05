import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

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
          background: '#f2efe8',
          color: '#24211e',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#a96c4a', fontSize: 22, letterSpacing: 5, textTransform: 'uppercase' }}>
          {site.name}
        </div>
        <div style={{ display: 'flex', maxWidth: 980, fontSize: 68, lineHeight: 1.05, letterSpacing: -3 }}>
          {site.positioning}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#716b64', fontSize: 20 }}>
          <span>Software engineering · AI systems · Product practice</span>
          <span>Selected work / Software × AI</span>
        </div>
      </div>
    ),
    size,
  )
}
