"use client"

import type { FormEvent } from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'

export default function LoginPage() {
  const router = useRouter()
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('')

    setPending(true)
    try {
      const response = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) })
      if (!response.ok) { setStatus('Login failed. Check your access code and try again.'); return }
      router.replace('/dashboard')
      router.refresh()
    } catch { setStatus('Unable to connect. Please try again.') }
    finally { setPending(false) }
  }

  return (
    <section className="auth-shell">
      <article className="auth-card">
        <h1 className="auth-card__title">Login</h1>

        <form className="auth-form" onSubmit={onSubmit}>
          <label>
            Access code
            <input type="password" autoComplete="current-password" required maxLength={512} value={code} onChange={(event) => setCode(event.target.value)} placeholder="Enter code" />
          </label>

          {status ? <p className="muted" role="alert">{status}</p> : null}

          <Button type="submit" disabled={pending}>{pending ? 'Signing in…' : 'Enter'}</Button>
        </form>
      </article>
    </section>
  )
}