'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function HeroAwareHeader({
  children,
  watchHero,
}: {
  children: ReactNode
  watchHero: boolean
}) {
  const headerRef = useRef<HTMLElement>(null)
  const [overHero, setOverHero] = useState(watchHero)

  useEffect(() => {
    if (!watchHero) return

    const header = headerRef.current
    const hero = document.getElementById('hero')
    if (!header || !hero) return
    const activeHeader = header as HTMLElement
    const activeHero = hero as HTMLElement

    let frame = 0

    function updateSurface() {
      frame = 0
      const heroBounds = activeHero.getBoundingClientRect()
      const headerHeight = activeHeader.getBoundingClientRect().height
      const scrollRange = Math.max(heroBounds.height - headerHeight, 1)
      const progress = Math.min(1, Math.max(0, (heroBounds.height - heroBounds.bottom) / scrollRange))
      const channel = Math.round(25 + 230 * progress)
      const alpha = 0.48 + 0.52 * progress
      const lightNav = progress < 0.75
      const overlapsHero = heroBounds.bottom > headerHeight && heroBounds.top < window.innerHeight

      activeHeader.style.backgroundColor = `rgba(${channel}, ${channel}, ${channel}, ${alpha})`
      activeHeader.style.color = lightNav ? 'var(--color-paper)' : 'var(--color-ink)'
      activeHeader.dataset.navTone = lightNav ? 'light' : 'dark'
      if (activeHeader.dataset.overHero !== String(overlapsHero)) setOverHero(overlapsHero)
    }

    function scheduleSurfaceUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSurface)
    }

    updateSurface()
    window.addEventListener('scroll', scheduleSurfaceUpdate, { passive: true })
    window.addEventListener('resize', scheduleSurfaceUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleSurfaceUpdate)
      window.removeEventListener('resize', scheduleSurfaceUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [watchHero])

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-hero-aware={watchHero}
      data-over-hero={overHero}
      data-nav-tone={watchHero ? 'light' : 'dark'}
    >
      {children}
    </header>
  )
}
