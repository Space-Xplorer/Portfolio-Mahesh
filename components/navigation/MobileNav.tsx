'use client'

import Link from 'next/link'
import type { KeyboardEvent } from 'react'
import { useRef } from 'react'
import { navigation } from '@/content/site'
import ResumeLink from '@/components/ui/ResumeLink'

export default function MobileNav() {
  const disclosureRef = useRef<HTMLDetailsElement>(null)

  function closeMenu() {
    if (disclosureRef.current) disclosureRef.current.open = false
  }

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
          <Link key={item.href} href={item.href} onClick={closeMenu}>{item.label}</Link>
        ))}
        <ResumeLink onClick={closeMenu}>Résumé</ResumeLink>
      </nav>
    </details>
  )
}
