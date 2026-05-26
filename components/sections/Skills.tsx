'use client'

import { skills } from '@/data/skills'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="06" label="skills" />

        <h2
          className="font-semibold mb-16 tracking-tight"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          What I Work With
        </h2>

        <AnimateOnScroll variant="fadeUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {skills.map((group) => (
              <div key={group.label}>
                <h3
                  className="font-mono text-xs uppercase tracking-widest mb-4 pb-3"
                  style={{
                    color: 'var(--text-tertiary)',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {group.label}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-sm transition-colors duration-150 cursor-default"
                      style={{ color: 'var(--text-secondary)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = 'var(--text-primary)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'var(--text-secondary)'
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
