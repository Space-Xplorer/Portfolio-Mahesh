'use client'

import { useEffect } from 'react'

/**
 * Moves keyboard focus to the page's main <h1> on mount without
 * overriding browser Back/Forward scroll restoration.
 */
export default function FocusHeading({ targetId = 'page-heading' }: { targetId?: string }) {
  useEffect(() => {
    const heading = document.getElementById(targetId)
    if (!heading) return
    heading.focus({ preventScroll: true })
  }, [targetId])

  return null
}
