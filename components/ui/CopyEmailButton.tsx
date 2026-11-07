'use client'

import { useEffect, useState } from 'react'

type CopyState = 'idle' | 'copied' | 'failed'

export default function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), state === 'copied' ? 2000 : 4000)
    return () => window.clearTimeout(timer)
  }, [state])

  if (!email) return null

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const liveMessage = state === 'copied' ? 'Copied!' : state === 'failed' ? 'Copy failed — use the mailto link' : ''

  return (
    <div className="copy-email">
      <a className="copy-email__address" href={`mailto:${email}`}>{email}</a>
      <button
        className="copy-email__button"
        type="button"
        onClick={copyEmail}
        aria-pressed={state === 'copied'}
        aria-label={state === 'copied' ? 'Email copied to clipboard' : `Copy ${email}`}
      >
        Copy email
      </button>
      <p className="copy-email__status" aria-live="polite">{liveMessage}</p>
    </div>
  )
}
