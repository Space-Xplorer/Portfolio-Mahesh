'use client'

import Link from 'next/link'
import type { KeyboardEvent } from 'react'
import { useRef } from 'react'
import { navigation, site } from '@/content/site'
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/ui/icons'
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
        {(site.email || site.github || site.linkedin) && (
          <span className="nav-contacts">
            {site.email ? <a href={`mailto:${site.email}`} aria-label="Email Maheshwar Patnala" onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}><EmailIcon /></a> : null}
            {site.github ? <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}><GitHubIcon /></a> : null}
            {site.linkedin ? <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}><LinkedInIcon /></a> : null}
          </span>
        )}
        <ResumeLink onClick={() => { if (disclosureRef.current) disclosureRef.current.open = false }}>Résumé</ResumeLink>
      </nav>
    </details>
  )
}
