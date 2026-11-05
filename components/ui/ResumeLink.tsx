import type { MouseEventHandler, ReactNode } from 'react'
import { site } from '@/content/site'

export default function ResumeLink({
  className,
  children = 'View résumé',
  onClick,
}: {
  className?: string
  children?: ReactNode
  onClick?: MouseEventHandler<HTMLAnchorElement>
}) {
  if (!site.resumeHref) return null

  return (
    <a
      className={className}
      href={site.resumeHref}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}
