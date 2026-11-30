import Link from 'next/link'
import { navigation, site } from '@/content/site'
import MobileNav from '@/components/navigation/MobileNav'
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
            <ResumeLink className="nav-resume">Résumé</ResumeLink>
          </nav>
          <MobileNav />
        </div>
      </HeroAwareHeader>
    </>
  )
}
