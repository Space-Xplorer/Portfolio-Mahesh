'use client'

import { useRef } from 'react'
import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import SectionLabel from '@/components/ui/SectionLabel'
import { slideLeft } from '@/lib/variants'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div ref={ref} className="max-w-2xl mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={slideLeft}
        >
          <SectionLabel number="02" label="about" />

          <h2
            className="font-semibold mb-6 tracking-tight"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--text-primary)',
              letterSpacing: '-0.01em',
            }}
          >
            Who I am.
          </h2>

          <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <p>
              I&apos;m a pre-final year CS (AI/ML) student at VNRVJIET, Hyderabad — building agentic
              AI systems, ML-driven decision platforms, and full-stack applications. I&apos;ve engineered
              stateful multi-agent orchestration at a Sweden-based startup, published two accepted
              conference papers, and ranked in the top 1,000 of 83,000+ teams at the Amazon ML Challenge 2025.
            </p>
            <p>
              Between commits, I follow geopolitics obsessively — election cycles, shifting alliances,
              the kind of slow-moving events that reshape the world faster than people expect. It&apos;s
              the same systems-thinking muscle, different domain.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-8">
            <span
              className="font-mono text-xs px-3 py-1.5 border"
              style={{
                color: 'var(--text-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              Hyderabad, India
            </span>
            <span
              className="font-mono text-xs px-3 py-1.5 border"
              style={{
                color: 'var(--text-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              VNRVJIET — CSE (AI/ML)
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
