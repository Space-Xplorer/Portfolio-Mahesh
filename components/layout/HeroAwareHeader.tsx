'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

const SECTION_IDS = ['featured', 'experience', 'projects', 'papers', 'about', 'contact']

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
    if (!header) return

    const hero = document.getElementById('hero')
    if (!hero) return

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        setOverHero(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    heroObserver.observe(hero)

    const sectionElements = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const visibleSections = new Map<string, number>()

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio)
          } else {
            visibleSections.delete(entry.target.id)
          }
        }

        let activeId = ''
        for (const id of SECTION_IDS) {
          if (visibleSections.has(id)) {
            activeId = id
            break
          }
        }

        const links = header.querySelectorAll<HTMLAnchorElement>('nav a[href*="#"]')
        for (const link of links) {
          const hash = link.getAttribute('href')?.split('#')[1] ?? ''
          if (hash && hash === activeId) {
            link.setAttribute('aria-current', 'true')
            link.dataset.active = 'true'
          } else {
            link.removeAttribute('aria-current')
            delete link.dataset.active
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )

    for (const el of sectionElements) {
      sectionObserver.observe(el)
    }

    return () => {
      heroObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [watchHero])

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-hero-aware={watchHero}
      data-over-hero={overHero}
      data-show-brand={!overHero}
      data-nav-tone={overHero ? 'light' : 'dark'}
    >
      {children}
    </header>
  )
}
