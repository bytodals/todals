'use client'

import { useEffect, useRef, useState } from 'react'
import { CONSENT_KEY, DENIED, clearVendorStorage, readConsent, sameConsent, writeConsent, type Consent } from '@/lib/analytics/consent'
import { trackingEnabled } from '@/lib/analytics/config'
import Analytics from './analytics'
import { disableGoogleAnalytics } from './GoogleAnalytics'

export default function PrivacyControls() {
  const [ready, setReady] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [consent, setConsent] = useState<Consent | null>(null)
  const [draft, setDraft] = useState<Consent>(DENIED)
  const [customize, setCustomize] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const current = useRef<Consent | null>(null)
  const settingsButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    const stored = readConsent()
    current.current = stored
    setConsent(stored)
    setDraft(stored ?? DENIED)
    setOpen(!stored)
    setEnabled(trackingEnabled())
    setReady(true)
    if (!stored?.analytics) clearVendorStorage('analytics')
    if (!stored?.recordings) clearVendorStorage('recordings')

    const refresh = () => {
      const next = readConsent()
      if (!sameConsent(current.current, next)) {
        disableGoogleAnalytics()
        if (!next?.analytics) clearVendorStorage('analytics')
        if (!next?.recordings) clearVendorStorage('recordings')
        // Reload removes vendor scripts, timers and event listeners from this document.
        window.location.reload()
      }
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) refresh()
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    const interval = window.setInterval(refresh, 60_000)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(interval)
    }
  }, [])

  function save(next: Consent) {
    const before = current.current
    // Refuse to enable tracking if the decision cannot be persisted.
    if (!writeConsent(next)) {
      setError('Your browser could not save these preferences. Optional tracking will remain off until preferences can be saved.')
      disableGoogleAnalytics()
      current.current = null
      setConsent(null)
      clearVendorStorage('analytics')
      clearVendorStorage('recordings')
      if (before?.analytics || before?.recordings) window.location.reload()
      return
    }
    current.current = next
    if (!next.analytics) { disableGoogleAnalytics(); clearVendorStorage('analytics') }
    if (!next.recordings) clearVendorStorage('recordings')
    // A React unmount does not unload Hotjar or other vendor scripts.
    if ((before?.analytics && !next.analytics) || (before?.recordings && !next.recordings)) {
      window.location.reload()
      return
    }
    setConsent(next)
    setDraft(next)
    setOpen(false)
    setCustomize(false)
    setError('')
    settingsButton.current?.focus()
  }

  function reopen() {
    setDraft(current.current ?? DENIED)
    setCustomize(true)
    setOpen(true)
    setError('')
    window.requestAnimationFrame(() => panel.current?.focus())
  }

  if (!ready) return null
  return <>
    {enabled && consent && <Analytics consent={consent} />}
    <div className="todals-privacy-link">
      <button ref={settingsButton} type="button" onClick={reopen} aria-expanded={open} aria-controls={open ? 'todals-privacy-panel' : undefined}>Cookie settings</button>
    </div>
    {open && <section id="todals-privacy-panel" ref={panel} tabIndex={-1} className="todals-privacy" data-hj-suppress aria-labelledby="todals-privacy-title">
      <p className="todals-privacy__eyebrow">TODALS / PRIVACY</p>
      <h2 id="todals-privacy-title">Your data, your choice.</h2>
      <p>Google Analytics and Vercel tools help me understand traffic and performance. Hotjar uses heatmaps and session recordings to improve the experience. These tools stay off unless you choose to allow them. You can change your choice at any time.</p>
      {customize && <div className="todals-privacy__options">
        <p><strong>Essential</strong> — Always on. Remembers your privacy preferences and supports core site functions.</p>
        <label><input type="checkbox" checked={draft.analytics} onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })} /><span><strong>Analytics</strong><small>Google Analytics, Vercel Analytics and Speed Insights: traffic, engagement and performance.</small></span></label>
        <label><input type="checkbox" checked={draft.recordings} onChange={(e) => setDraft({ ...draft, recordings: e.target.checked })} /><span><strong>UX &amp; behaviour</strong><small>Hotjar: heatmaps, clicks, scrolling and session recordings of public pages.</small></span></label>
      </div>}
      <div className="todals-privacy__actions">
        <button type="button" onClick={() => save({ analytics: true, recordings: true })}>Accept all</button>
        <button type="button" onClick={() => save(DENIED)}>Reject all</button>
        {customize ? <button type="button" onClick={() => save(draft)}>Save preferences</button> : <button type="button" onClick={() => setCustomize(true)}>Customize</button>}
        {consent && <button type="button" onClick={() => { setOpen(false); settingsButton.current?.focus() }}>Cancel</button>}
      </div>
      <p className="todals-privacy__details"><a href="/privacy">Privacy &amp; tracking information</a></p>
      {error && <p role="alert">{error}</p>}
    </section>}
  </>
}
