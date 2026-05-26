'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

const navLinks = [
  { label: '01 about', href: '#about', section: 'about' },
  { label: '02 projects', href: '#projects', section: 'projects' },
  { label: '03 research', href: '#research', section: 'research' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = ['about', 'projects', 'research', 'experience', 'skills', 'contact']
    const observers: IntersectionObserver[] = []

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.4 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-6 md:px-12 lg:px-24 transition-all duration-300"
        style={{
          background: 'rgba(12, 12, 16, 0.8)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <a
          href="#hero"
          className="font-mono text-sm font-medium tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          mahesh.
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.section}
              href={link.href}
              className="font-mono text-xs tracking-wider uppercase transition-colors duration-150"
              style={{
                color: activeSection === link.section ? 'var(--accent)' : 'var(--text-secondary)',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-wider uppercase transition-colors duration-150 hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            resume ↗
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <span className="block w-5 h-px" style={{ backgroundColor: 'var(--text-primary)' }} />
          <span className="block w-5 h-px" style={{ backgroundColor: 'var(--text-primary)' }} />
          <span className="block w-5 h-px" style={{ backgroundColor: 'var(--text-primary)' }} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10"
            style={{ backgroundColor: 'var(--bg-primary)' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <button
              className="absolute top-5 right-6 font-mono text-sm"
              style={{ color: 'var(--text-secondary)' }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              ✕
            </button>

            {navLinks.map((link) => (
              <a
                key={link.section}
                href={link.href}
                className="font-mono text-lg tracking-widest uppercase"
                style={{
                  color: activeSection === link.section ? 'var(--accent)' : 'var(--text-primary)',
                }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-lg tracking-widest uppercase"
              style={{ color: 'var(--text-secondary)' }}
              onClick={() => setMobileOpen(false)}
            >
              resume ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
