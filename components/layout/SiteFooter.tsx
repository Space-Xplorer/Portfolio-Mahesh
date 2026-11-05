import { site } from '@/content/site'
import ResumeLink from '@/components/ui/ResumeLink'

export default function SiteFooter() {
  const contacts = [
    site.email ? { label: 'Email', href: `mailto:${site.email}` } : null,
    site.linkedin ? { label: 'LinkedIn', href: site.linkedin } : null,
    site.github ? { label: 'GitHub', href: site.github } : null,
  ].filter((item): item is { label: string; href: string; download?: boolean } => item !== null)

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <p><span className="site-footer__credit" data-thread-credit>Built with care by Mahesh.</span></p>
        {(contacts.length > 0 || site.resumeHref) && (
          <div className="site-footer__links">
            {contacts.map((contact) => (
              <a key={contact.label} href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}>{contact.label}</a>
            ))}
            <ResumeLink>Résumé</ResumeLink>
          </div>
        )}
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
