import Link from 'next/link'
import { contactInfo } from '@/lib/contact'
import { site } from '@/content/site'
import ResumeLink from '@/components/ui/ResumeLink'

const FEATURED_LINKS = [
  { label: 'Daksha', href: '/work/daksha' },
  { label: 'Research', href: '/work/research-internship' },
  { label: 'Orbimesh', href: '/work/orbimesh' },
  { label: 'Vivlit', href: '/work/vivlit' },
] as const

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <p className="site-footer__name">{site.name}</p>
            <p className="site-footer__line">{site.introduction}</p>
            <p className="site-footer__line">Open to graduate SWE and AI engineering roles.</p>
          </div>
          <nav className="site-footer__col" aria-label="Footer">
            <h2 className="site-footer__heading">Work</h2>
            <ul className="site-footer__list">
              {FEATURED_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-footer__col">
            <h2 className="site-footer__heading">Connect</h2>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${contactInfo.email}`}>Email</a>
              </li>
              <li>
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              {contactInfo.linkedin ? (
                <li>
                  <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ) : null}
              <li>
                <ResumeLink>Résumé</ResumeLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p><span className="site-footer__credit" data-thread-credit>Built with care by Mahesh.</span></p>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  )
}
