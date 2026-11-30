import CopyEmailButton from '@/components/ui/CopyEmailButton'
import ContactForm from '@/components/ui/ContactForm'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/icons'
import ResumeLink from '@/components/ui/ResumeLink'
import { site } from '@/content/site'

export default function ContactPanel() {
  return (
    <section className="contact-panel" id="contact" aria-labelledby="contact-heading">
      <div className="shell">
        <div className="contact-panel__inner">
          <h2 id="contact-heading">Contact</h2>
          <p className="contact-panel__intro">Open to graduate SWE and AI engineering roles.</p>
          <div className="contact-panel__actions">
            <CopyEmailButton email={site.email} />
            {site.github ? (
              <a className="contact-panel__link" href={site.github} target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            ) : null}
            {site.linkedin ? (
              <a className="contact-panel__link" href={site.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
            ) : null}
            <ResumeLink className="contact-panel__link" />
          </div>
          <ContactForm formspreeEndpoint={site.formspreeEndpoint} />
        </div>
      </div>
    </section>
  )
}
