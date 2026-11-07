'use client'

import { useState, type FormEvent } from 'react'

type FieldErrors = { name?: string; email?: string; message?: string }
type FormStatus = 'idle' | 'success' | 'error'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm({ formspreeEndpoint }: { formspreeEndpoint: string }) {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [pending, setPending] = useState(false)

  function validate(name: string, email: string, message: string): FieldErrors {
    const next: FieldErrors = {}
    if (name.trim().length < 1 || name.trim().length > 100) next.name = 'Enter your name (up to 100 characters).'
    if (!emailPattern.test(email.trim()) || email.trim().length > 120) next.email = 'Enter a valid email address.'
    if (message.trim().length < 1 || message.trim().length > 2000) next.message = 'Enter a message (up to 2000 characters).'
    return next
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const gotcha = String(data.get('_gotcha') ?? '')
    const nextErrors = validate(name, email, message)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      return
    }

    if (gotcha.trim()) {
      setStatus('success')
      form.reset()
      return
    }

    if (!formspreeEndpoint) {
      setStatus('error')
      return
    }

    setPending(true)
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, _gotcha: gotcha }),
      })
      if (!response.ok) throw new Error('Request failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    } finally {
      setPending(false)
    }
  }

  const statusMessage = status === 'success'
    ? "Message sent — I'll be in touch."
    : status === 'error'
      ? 'Something went wrong — email me directly.'
      : ''

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="contact-form__field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required aria-invalid={Boolean(errors.name)} />
        {errors.name && <p className="contact-form__error">{errors.name}</p>}
      </div>
      <div className="contact-form__field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={120} required aria-invalid={Boolean(errors.email)} />
        {errors.email && <p className="contact-form__error">{errors.email}</p>}
      </div>
      <div className="contact-form__field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={5} maxLength={2000} required aria-invalid={Boolean(errors.message)} />
        {errors.message && <p className="contact-form__error">{errors.message}</p>}
      </div>
      <div className="contact-form__gotcha">
        <label htmlFor="contact-gotcha">Leave this empty</label>
        <input id="contact-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button button--light" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send message'}</button>
      <p className={`contact-form__status${status === 'error' ? ' contact-form__status--error' : ''}`} aria-live="polite">{statusMessage}</p>
    </form>
  )
}
