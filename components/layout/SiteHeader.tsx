import Link from 'next/link'
import { navigation, site } from '@/content/site'
import MobileNav from '@/components/navigation/MobileNav'
import { EmailIcon, GitHubIcon, LinkedInIcon } from '@/components/ui/icons'
import ResumeLink from '@/components/ui/ResumeLink'
import HeroAwareHeader from '@/components/layout/HeroAwareHeader'

export default function SiteHeader({ overHero = false }: { overHero?: boolean }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <HeroAwareHeader key={overHero ? 'hero' : 'static'} watchHero={overHero}>
        <div className="site-header__inner shell">
          <Link className="wordmark" href="/" aria-label={`${site.name}, home`}>
            {site.name}
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
            {(site.email || site.github || site.linkedin) && (
              <span className="nav-contacts">
                {site.email ? <a href={`mailto:${site.email}`} aria-label="Email Maheshwar Patnala"><EmailIcon /></a> : null}
                {site.github ? <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><GitHubIcon /></a> : null}
                {site.linkedin ? <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a> : null}
              </span>
            )}
            <ResumeLink className="nav-resume">Résumé</ResumeLink>
          </nav>
          <MobileNav />
        </div>
      </HeroAwareHeader>
    </>
  )
}
