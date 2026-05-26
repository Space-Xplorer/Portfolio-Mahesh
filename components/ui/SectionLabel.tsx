'use client'

interface SectionLabelProps {
  number: string
  label: string
}

export default function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="text-xs font-mono font-semibold tracking-wider" style={{ color: 'var(--accent)' }}>
        {number}
      </span>
      <span className="text-xs font-mono tracking-widest uppercase" style={{ color: 'var(--text-tertiary)' }}>
        // {label}
      </span>
    </div>
  )
}
