'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Tag from '@/components/ui/Tag'
import type { Project } from '@/data/projects'
import type { ResearchPaper } from '@/data/research'
import type { Experience } from '@/data/experience'

export type ModalItem =
  | { kind: 'project'; data: Project }
  | { kind: 'research'; data: ResearchPaper }
  | { kind: 'experience'; data: Experience }

const STATUS_LABEL: Record<string, string> = {
  accepted: 'Accepted',
  'under-review': 'Under Review',
  'in-progress': 'In Progress',
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      onClick={onClose}
      aria-label="Close"
      className="p-2 transition-opacity duration-150 hover:opacity-50"
      style={{ color: 'var(--text-tertiary)' }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  )
}

function Bullets({ bullets }: { bullets: string[] }) {
  return (
    <ul className="space-y-3">
      {bullets.map((b, i) => (
        <li key={i} className="text-sm flex gap-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true">—</span>
          {b}
        </li>
      ))}
    </ul>
  )
}

function ProjectContent({ data }: { data: Project }) {
  const hasGithub = data.links.github && data.links.github !== '#'
  const hasPaper = data.links.paper && data.links.paper !== '#'

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-4">
        {data.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>

      <div className="flex items-baseline justify-between gap-4 mb-2">
        <h2 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          {data.title}
        </h2>
        <span className="font-mono text-xs shrink-0" style={{ color: 'var(--text-tertiary)' }}>
          {data.year}
        </span>
      </div>

      <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
        {data.description}
      </p>

      {data.bullets && data.bullets.length > 0 && (
        <div className="mb-6">
          <Bullets bullets={data.bullets} />
        </div>
      )}

      {(data.links.demo || hasGithub || hasPaper) && (
        <div className="flex gap-6 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          {data.links.demo && (
            <a href={data.links.demo} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs transition-opacity duration-150 hover:opacity-60"
              style={{ color: 'var(--accent)' }}>
              ↗ Live Demo
            </a>
          )}
          {hasGithub && (
            <a href={data.links.github} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs transition-opacity duration-150 hover:opacity-60"
              style={{ color: 'var(--accent)' }}>
              GitHub →
            </a>
          )}
          {hasPaper && (
            <a href={data.links.paper} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs transition-opacity duration-150 hover:opacity-60"
              style={{ color: 'var(--accent)' }}>
              Read Paper →
            </a>
          )}
        </div>
      )}
    </>
  )
}

function ResearchContent({ data }: { data: ResearchPaper }) {
  const hasPaper = data.links.paper && data.links.paper !== '#'

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <Tag variant="status" status={data.status}>{STATUS_LABEL[data.status]}</Tag>
        {data.role && (
          <span
            className="font-mono text-xs px-2 py-0.5 border"
            style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
          >
            {data.role}
          </span>
        )}
        <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
          {data.year}
        </span>
      </div>

      <h2 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
        {data.title}
      </h2>

      {data.subtitle && (
        <p className="text-sm mb-1" style={{ color: 'var(--accent)' }}>
          {data.subtitle}
        </p>
      )}

      <p className="font-mono text-xs mb-6" style={{ color: 'var(--text-tertiary)' }}>
        {data.conference}
      </p>

      <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
        {data.abstract}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {data.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>

      {hasPaper && (
        <div className="pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <a href={data.links.paper} target="_blank" rel="noopener noreferrer"
            className="font-mono text-xs transition-opacity duration-150 hover:opacity-60"
            style={{ color: 'var(--accent)' }}>
            Read Paper →
          </a>
        </div>
      )}
    </>
  )
}

function ExperienceContent({ data }: { data: Experience }) {
  return (
    <>
      <div className="mb-5">
        <h2 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
          {data.role}
        </h2>
        <p className="text-sm font-medium mb-2" style={{ color: 'var(--accent)' }}>
          {data.company}
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
            {data.period}
          </span>
          {data.location && (
            <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
              · {data.location}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
        {data.description}
      </p>

      <div className="mb-6">
        <Bullets bullets={data.bullets} />
      </div>

      <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        {data.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>
    </>
  )
}

export default function DetailModal({ item, onClose }: { item: ModalItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '640px',
              maxHeight: '85vh',
              overflowY: 'auto',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-accent)',
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(124, 106, 247, 0.08)',
            }}
          >
            <div
              className="flex justify-end px-6 pt-4 pb-0"
              style={{
                position: 'sticky',
                top: 0,
                backgroundColor: 'var(--bg-secondary)',
                zIndex: 1,
              }}
            >
              <CloseButton onClose={onClose} />
            </div>

            <div className="px-8 pb-8 pt-3">
              {item.kind === 'project' && <ProjectContent data={item.data} />}
              {item.kind === 'research' && <ResearchContent data={item.data} />}
              {item.kind === 'experience' && <ExperienceContent data={item.data} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
