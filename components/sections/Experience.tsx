'use client'

import { useState } from 'react'
import { experience, type Experience } from '@/data/experience'
import SectionLabel from '@/components/ui/SectionLabel'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import DetailModal from '@/components/ui/DetailModal'

export default function Experience() {
  const [selected, setSelected] = useState<Experience | null>(null)

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="05" label="experience" />

        <h2
          className="font-semibold mb-16 tracking-tight"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          Where I&apos;ve Worked
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-3 top-2 bottom-2 w-px"
            style={{ backgroundColor: 'var(--border)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {experience.map((item, i) => (
              <AnimateOnScroll key={item.id} variant="fadeUp" delay={i * 0.1}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelected(item)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelected(item)}
                  className="relative pl-10 py-5 px-5 -mx-5 transition-all duration-200"
                  style={{ cursor: 'pointer', borderRadius: '2px' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-0 top-6 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                    aria-hidden="true"
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full border-2"
                      style={{
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--bg-primary)',
                      }}
                    />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-1">
                    <div>
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
                        {item.company}
                        {item.location && (
                          <span className="font-normal ml-2" style={{ color: 'var(--text-tertiary)' }}>
                            · {item.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono text-sm" style={{ color: 'var(--text-tertiary)' }}>
                        {item.period}
                      </span>
                      <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                        Details →
                      </span>
                    </div>
                  </div>

                  <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>

      <DetailModal
        item={selected ? { kind: 'experience', data: selected } : null}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
