'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { CONSENT_KEY, DENIED, clearVendorStorage, readConsent, revoked, writeConsent, type Consent } from '@/lib/analytics/consent'
import { enableVercel, gaId, contentsquareTagId, pinterestTagId, isPublicPath, trackingEnabled } from '@/lib/analytics/config'
import Analytics from './Analytics'
import { disableGoogleAnalytics } from './GoogleAnalytics'
import { markTrackingDocument } from './TrackingBoundary'

export default function PrivacyControls() {
  const pathname = usePathname() ?? ''
  const [ready, setReady] = useState(false)
  const [consent, setConsent] = useState<Consent | null>(null)
  const [draft, setDraft] = useState<Consent>(DENIED)
  const [customize, setCustomize] = useState(false)
  const [error, setError] = useState(false)
  const current = useRef<Consent | null>(null)
  const settingsButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  function apply(value: Consent | null) {
    const old = current.current ?? DENIED
    const next = value ?? DENIED
    if (revoked(old, next)) {
      if (!next.analytics) disableGoogleAnalytics()
      clearVendorStorage(next)
      // Third-party SDKs cannot be reliably unloaded by removing their DOM tags.
      // A fresh document is the boundary for consent withdrawal.
      window.location.reload()
      return
    }
    current.current = value
    setConsent(value)
    setDraft(next)
  }

  useEffect(() => {
    apply(readConsent())
    setReady(true)
    function sync(event?: StorageEvent) {
      if (event && event.key !== CONSENT_KEY && event.key !== null) return
      apply(readConsent())
    }
    const onPageShow = () => sync()
    const onVisibility = () => { if (!document.hidden) sync() }
    window.addEventListener('storage', sync)
    window.addEventListener('pageshow', onPageShow)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('pageshow', onPageShow)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const active = ready && isPublicPath(pathname) && typeof window !== 'undefined' && trackingEnabled(window.location.hostname)
  useEffect(() => {
    if (active && ((consent?.analytics && (gaId || enableVercel)) || (consent?.recordings && contentsquareTagId) || (consent?.marketing && pinterestTagId))) markTrackingDocument()
  }, [active, consent])

  function save(value: Consent) {
    if (!writeConsent(value)) {
      // Do not start optional tracking if the preference cannot be saved.
      try { window.localStorage.removeItem(CONSENT_KEY) } catch { /* blocked */ }
      apply(DENIED)
      setError(true)
      return
    }
    setError(false)
    apply(value)
    setCustomize(false)
    settingsButton.current?.focus()
  }

  function openSettings() {
    setDraft(consent ?? DENIED)
    setCustomize(true)
    setTimeout(() => panel.current?.focus(), 0)
  }

  if (!ready) return null
  const showBanner = consent === null || customize || error
  return <>
    <div className="todals-privacy-links site-shell">
      <Link href="/privacy">Privacy</Link>
      <button ref={settingsButton} type="button" onClick={openSettings}>Cookie settings</button>
    </div>
    {showBanner && <section ref={panel} tabIndex={-1} className="todals-consent" aria-labelledby="todals-consent-title">
      <p className="todals-consent__kicker">[ Privacy preferences ]</p>
      <h2 id="todals-consent-title">Your data, your choice.</h2>
      <p>Optional tools help me understand traffic and improve the website. They stay off unless you choose to enable them.</p>
      <Link href="/privacy">Read the privacy information ↗</Link>
      {customize && <fieldset className="todals-consent__choices">
        <legend>Choose what to allow</legend>
        <label><input type="checkbox" checked disabled /> <span><strong>Essential</strong><small>Security, login and saved privacy preferences.</small></span></label>
        <label><input type="checkbox" checked={draft.analytics} onChange={event => setDraft({ ...draft, analytics: event.target.checked })} /> <span><strong>Analytics</strong><small>Google Analytics and optional Vercel measurement.</small></span></label>
        <label><input type="checkbox" checked={draft.recordings} onChange={event => setDraft({ ...draft, recordings: event.target.checked })} /> <span><strong>UX &amp; behaviour</strong><small>Contentsquare heatmaps and session recordings.</small></span></label>
        <label><input type="checkbox" checked={draft.marketing} onChange={event => setDraft({ ...draft, marketing: event.target.checked })} /> <span><strong>Marketing</strong><small>Pinterest measures visits and advertising performance.</small></span></label>
      </fieldset>}
      {error && <p role="alert">Your preferences could not be saved. Optional tracking will remain off.</p>}
      <div className="todals-consent__actions">
        <button type="button" onClick={() => save(DENIED)}>Reject all</button>
        <button type="button" onClick={() => save({ analytics: true, recordings: true, marketing: true })}>Accept all</button>
        {customize ? <button type="button" onClick={() => save(draft)}>Save preferences</button> : <button type="button" onClick={openSettings}>Customize</button>}
        {customize && consent !== null && <button type="button" onClick={() => { setCustomize(false); settingsButton.current?.focus() }}>Cancel</button>}
      </div>
    </section>}
    {active && consent && <Analytics consent={consent} pathname={pathname} />}
  </>
}
