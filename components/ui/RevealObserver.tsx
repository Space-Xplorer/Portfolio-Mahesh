'use client'

import { useEffect } from 'react'

export default function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'))
    if (items.length === 0) return

    document.documentElement.classList.add('js-reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    )

    for (const item of items) {
      const rect = item.getBoundingClientRect()
      if (rect.top < window.innerHeight) {
        item.classList.add('is-revealed')
      } else {
        observer.observe(item)
      }
    }

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('js-reveal-ready')
    }
  }, [])

  return null
}
