'use client'

interface TagProps {
  children: string
  variant?: 'default' | 'status'
  status?: 'accepted' | 'under-review' | 'in-progress'
}

export default function Tag({ children, variant = 'default', status }: TagProps) {
  if (variant === 'status' && status) {
    const statusStyles = {
      accepted: {
        color: '#4AF89A',
        backgroundColor: 'rgba(74, 248, 154, 0.1)',
        borderColor: 'rgba(74, 248, 154, 0.25)',
      },
      'under-review': {
        color: '#F7C94A',
        backgroundColor: 'rgba(247, 201, 74, 0.1)',
        borderColor: 'rgba(247, 201, 74, 0.25)',
      },
      'in-progress': {
        color: 'var(--text-tertiary)',
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border)',
      },
    }

    const style = statusStyles[status]

    return (
      <span
        className="inline-block px-2 py-0.5 text-xs font-mono font-medium tracking-wider uppercase border"
        style={{ ...style, borderRadius: '2px' }}
      >
        {children}
      </span>
    )
  }

  return (
    <span
      className="inline-block px-2 py-0.5 text-xs font-mono font-medium tracking-wider uppercase border"
      style={{
        color: 'var(--accent)',
        backgroundColor: 'rgba(124, 106, 247, 0.1)',
        borderColor: 'rgba(124, 106, 247, 0.2)',
        borderRadius: '2px',
      }}
    >
      {children}
    </span>
  )
}
