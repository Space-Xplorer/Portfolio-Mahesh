'use client'

import { useState } from 'react'
import { projects, type Project } from '@/data/projects'
import SectionLabel from '@/components/ui/SectionLabel'
import Tag from '@/components/ui/Tag'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import DetailModal from '@/components/ui/DetailModal'
import { staggerContainer, fadeUp } from '@/lib/variants'
import { motion } from 'motion/react'
import Image from 'next/image'

function ProjectImage({ src, alt, height }: { src?: string; alt: string; height: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="relative w-full overflow-hidden mb-4"
      style={{
        height,
        background: 'linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%)',
      }}
    >
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          unoptimized
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-mono text-xs uppercase tracking-widest select-none"
            style={{ color: 'var(--text-tertiary)' }}
          >
            {alt}
          </span>
        </div>
      )}
    </div>
  )
}

function CardLinks({ links }: { links: Project['links'] }) {
  const hasDemo = !!links.demo
  const hasGithub = links.github && links.github !== '#'
  if (!hasDemo && !hasGithub) return null
  return (
    <div className="flex gap-4">
      {hasDemo && (
        <a
          href={links.demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="font-mono text-xs transition-opacity duration-150 hover:opacity-70"
          style={{ color: 'var(--accent)' }}
        >
          ↗ Live
        </a>
      )}
      {hasGithub && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="font-mono text-xs transition-opacity duration-150 hover:opacity-70"
          style={{ color: 'var(--accent)' }}
        >
          GitHub
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const featured = projects.find((p) => p.featured)
  const nonFeatured = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="03" label="projects" />

        <h2
          className="font-semibold mb-12 tracking-tight"
          style={{
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
          }}
        >
          Selected Work
        </h2>

        {/* Featured project */}
        {featured && (
          <AnimateOnScroll variant="fadeUp" className="mb-10">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelected(featured)}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(featured)}
              className="group relative border transition-all duration-200"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-accent)'
                e.currentTarget.style.boxShadow = '0 8px 40px var(--accent-glow)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <ProjectImage src={featured.image} alt={featured.title} height="280px" />

              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {featured.title}
                  </h3>
                  <span
                    className="font-mono text-xs uppercase tracking-widest shrink-0 pt-1"
                    style={{ color: 'var(--text-tertiary)' }}
                  >
                    // featured
                  </span>
                </div>

                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                  {featured.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {featured.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    {featured.year}
                  </span>
                  <div className="flex items-center gap-6">
                    <CardLinks links={featured.links} />
                    <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      Details →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        )}

        {/* Non-featured grid */}
        {nonFeatured.length > 0 && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {nonFeatured.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
                className="group border flex flex-col transition-all duration-200"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border)',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-accent)'
                  e.currentTarget.style.boxShadow = '0 8px 32px var(--accent-glow)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <ProjectImage src={project.image} alt={project.title} height="180px" />

                <div className="p-5 flex flex-col flex-1">
                  <h3
                    className="text-base font-semibold mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm leading-relaxed mb-4 flex-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      {project.year}
                    </span>
                    <div className="flex items-center gap-4">
                      <CardLinks links={project.links} />
                      <span className="font-mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                        Details →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <DetailModal
        item={selected ? { kind: 'project', data: selected } : null}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
