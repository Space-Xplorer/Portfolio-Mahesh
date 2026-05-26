'use client'

import { useState } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

type FormData = { name: string; email: string; message: string }
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const FORMSPREE_URL = process.env.NEXT_PUBLIC_FORMSPREE_URL ?? ''

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' })
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    color: 'var(--text-primary)',
    padding: '12px 16px',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 150ms ease',
    borderRadius: '2px',
  }

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-2xl mx-auto">
        <AnimateOnScroll variant="fadeUp">
          <SectionLabel number="07" label="contact" />

          <h2
            className="font-semibold mb-4 tracking-tight"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.01em',
            }}
          >
            Let&apos;s build something.
          </h2>

          <p className="text-sm mb-12 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Open to SWE internships, research collaborations, and interesting problems.
            Currently in Hyderabad · Available for remote work.
          </p>

          {/* Contact form */}
          {submitStatus === 'success' ? (
            <div
              className="p-6 border mb-12 font-mono text-sm"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--success)',
                backgroundColor: 'rgba(74, 248, 154, 0.05)',
              }}
            >
              Message received. I&apos;ll get back to you soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-12">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                aria-label="Your name"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                aria-label="Your email"
              />
              <textarea
                name="message"
                placeholder="Message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--border-accent)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                aria-label="Your message"
              />
              {submitStatus === 'error' && (
                <p className="font-mono text-xs" style={{ color: 'var(--error)' }}>
                  Something went wrong. Try emailing me directly.
                </p>
              )}
              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="px-6 py-3 text-sm font-medium transition-opacity duration-150 disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--text-inverted)',
                }}
              >
                {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}

          {/* Social links */}
          <div className="flex flex-wrap gap-3 mb-16">
            {[
              { label: 'maheshwarpatn@gmail.com', href: 'mailto:maheshwarpatn@gmail.com' },
              { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/maheshwarpatnala/' },
              { label: 'GitHub ↗', href: 'https://github.com/Space-Xplorer' },
              { label: 'Download Resume ↓', href: '/resume.pdf', download: 'Mahesh_Resume.pdf' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...('download' in link ? { download: link.download } : { target: '_blank', rel: 'noopener noreferrer' })}
                className="font-mono text-sm px-4 py-2 border transition-all duration-150"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.borderColor = 'var(--border-accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-secondary)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <footer
            className="font-mono text-xs pt-6"
            style={{
              color: 'var(--text-tertiary)',
              borderTop: '1px solid var(--border)',
            }}
          >
            Built with Next.js · Deployed on Vercel · © 2026 Mahesh
          </footer>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
