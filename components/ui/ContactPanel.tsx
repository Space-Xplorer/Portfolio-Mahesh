import ContactForm from '@/components/ui/ContactForm'
import ResumeLink from '@/components/ui/ResumeLink'
import { contactInfo } from '@/lib/contact'
import { site } from '@/content/site'

export default function ContactPanel() {
  return (
    <section className="contact-panel" id="contact" aria-labelledby="contact-heading">
      <div className="shell">
        <div className="contact-card reveal-item">
          <div className="contact-card__info">
            <h2 id="contact-heading">Contact</h2>
            <p className="contact-panel__intro">Open to graduate SWE and AI engineering roles.</p>
            <ul className="contact-card__links" aria-label="Direct contact links">
              <li>
                <a className="contact-panel__link" href={`mailto:${contactInfo.email}`}>
                  Email <span className="contact-panel__detail">{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  className="contact-panel__link"
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              {contactInfo.linkedin ? (
                <li>
                  <a
                    className="contact-panel__link"
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ) : null}
              <li>
                <ResumeLink className="contact-panel__link" />
              </li>
            </ul>
          </div>
          <div className="contact-card__form">
            <h3 className="contact-card__form-heading">Or send a message</h3>
            <ContactForm formspreeEndpoint={site.formspreeEndpoint} />
          </div>
        </div>
      </div>
    </section>
  )
}
