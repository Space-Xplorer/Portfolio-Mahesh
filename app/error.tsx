'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log to console in dev; swap for a real error reporter (e.g. Sentry) in prod if needed.
    console.error('[GlobalError]', error)
  }, [error])

  return (
    <main id="main-content" tabIndex={-1} className="not-found shell">
      <p className="eyebrow">Something went wrong</p>
      <h1>An unexpected error occurred.</h1>
      <p style={{ color: 'var(--color-muted)', marginBottom: '2rem' }}>
        Try refreshing the page. If the problem persists, come back later.
      </p>
      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
        <button
          className="button button--outline"
          onClick={reset}
        >
          Try again
        </button>
        <Link className="text-link" href="/">
          Back to the homepage <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  )
}
