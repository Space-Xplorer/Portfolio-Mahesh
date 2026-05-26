'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import SectionLabel from '@/components/ui/SectionLabel'

const ROTATING_WORDS = ['Builder', 'Researcher', 'Competitive Programmer', 'Geopolitics Nerd']

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [showScrollHint, setShowScrollHint] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setShowScrollHint(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Background blob */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] pointer-events-none z-0"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle at center, #7C6AF720 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full pt-24">
        <SectionLabel number="01" label="init" />

        <p className="font-mono text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
          Hello, I&apos;m
        </p>

        <h1
          className="font-semibold leading-tight tracking-tight mb-4"
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.03em',
          }}
        >
          Mahesh
        </h1>

        <div className="flex items-center gap-3 mb-6 h-10 overflow-hidden">
          <span className="text-2xl md:text-3xl font-medium" style={{ color: 'var(--text-secondary)' }}>
            I&apos;m a
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-3xl font-medium"
              style={{ color: 'var(--accent)' }}
            >
              {ROTATING_WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <p
          className="text-base max-w-xl mb-10 leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          I build AI systems that work in the real world — from insurance underwriting to satellite
          wildfire detection. Engineering student at VNRVJIET. Developer at Orbimesh. Occasionally
          right about elections.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 text-sm font-medium rounded-sm transition-all duration-150 hover:opacity-90 hover:-translate-y-px"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--text-inverted)',
            }}
          >
            View Projects →
          </a>
          <a
            href="#research"
            className="px-6 py-3 text-sm font-medium rounded-sm border transition-all duration-150"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-primary)'
            }}
          >
            Read Research →
          </a>
        </div>

        <AnimatePresence>
          {showScrollHint && (
            <motion.p
              className="mt-16 font-mono text-xs"
              style={{ color: 'var(--text-tertiary)' }}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              aria-hidden="true"
            >
              ↓ scroll
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
