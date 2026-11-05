'use client'

import Link from 'next/link'
import type { KeyboardEvent } from 'react'
import { useRef } from 'react'
import { navigation } from '@/content/site'
import ResumeLink from '@/components/ui/ResumeLink'

export default function MobileNav() {
  const disclosureRef = useRef<HTMLDetailsElement>(null)

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === 'Escape' && disclosureRef.current?.open) {
      event.preventDefault()
      disclosureRef.current.open = false
      disclosureRef.current.querySelector('summary')?.focus()
    }
  }

  return (
    <details ref={disclosureRef} className="mobile-nav" onKeyDown={handleKeyDown}>
      <summary className="mobile-nav__trigger">
        <span className="mobile-nav__label">Menu</span>
        <span aria-hidden="true" className="mobile-nav__icon">+</span>
      </summary>
      <nav id="mobile-navigation-panel" className="mobile-nav__panel" aria-label="Mobile navigation">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}>{item.label}</Link>
        ))}
        <ResumeLink onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}>Résumé</ResumeLink>
      </nav>
    </details>
  )
}
