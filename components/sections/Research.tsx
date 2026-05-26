'use client'

import { useState } from 'react'
import { research, type ResearchPaper } from '@/data/research'
import SectionLabel from '@/components/ui/SectionLabel'
import Tag from '@/components/ui/Tag'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import DetailModal from '@/components/ui/DetailModal'

const STATUS_LABEL: Record<string, string> = {
  accepted: 'Accepted',
  'under-review': 'Under Review',
  'in-progress': 'In Progress',
}

export default function Research() {
  const [selected, setSelected] = useState<ResearchPaper | null>(null)

  return (
    <section id="research" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="04" label="research" />

        <h2
          className="font-semibold mb-16 tracking-tight"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          Published Research
        </h2>

        <div className="flex flex-col gap-8">
          {research.map((paper, i) => (
            <AnimateOnScroll key={paper.id} variant="fadeUp" delay={i * 0.1}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelected(paper)}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(paper)}
                className="pl-6 py-6 pr-6 border border-l-2 transition-all duration-200"
                style={{
                  borderColor: 'var(--border)',
                  borderLeftColor: 'var(--accent)',
                  backgroundColor: 'var(--bg-secondary)',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-accent)'
                  e.currentTarget.style.borderLeftColor = 'var(--accent)'
                  e.currentTarget.style.boxShadow = '0 4px 24px var(--accent-glow)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.borderLeftColor = 'var(--accent)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag variant="status" status={paper.status}>
                      {STATUS_LABEL[paper.status]}
                    </Tag>
                    {paper.role && (
                      <span
                        className="font-mono text-xs px-2 py-0.5 border"
                        style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
                      >
                        {paper.role}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sm" style={{ color: 'var(--text-tertiary)' }}>
                    {paper.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  {paper.title}
                </h3>

                {paper.subtitle && (
                  <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {paper.subtitle}
                  </p>
                )}

                <p className="font-mono text-xs mb-4" style={{ color: 'var(--text-tertiary)' }}>
                  {paper.conference}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    Details →
                  </span>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      <DetailModal
        item={selected ? { kind: 'research', data: selected } : null}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
