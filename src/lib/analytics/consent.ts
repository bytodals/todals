export type Consent = { analytics: boolean; recordings: boolean }
type StoredConsent = Consent & { version: 1; expiresAt: number }
export const CONSENT_KEY = 'todals:privacy:v1'
export const DENIED: Consent = { analytics: false, recordings: false }
const MAX_AGE = 180 * 24 * 60 * 60 * 1000

export function parseConsent(raw: string | null, now = Date.now()): Consent | null {
  try {
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<StoredConsent> | null
    if (!value || value.version !== 1 || typeof value.expiresAt !== 'number' ||
      !Number.isFinite(value.expiresAt) || value.expiresAt <= now ||
      typeof value.analytics !== 'boolean' || typeof value.recordings !== 'boolean') return null
    return { analytics: value.analytics, recordings: value.recordings }
  } catch { return null }
}

export function readConsent(): Consent | null {
  try { return parseConsent(window.localStorage.getItem(CONSENT_KEY)) }
  catch { return null }
}

export function writeConsent(value: Consent): boolean {
  try {
    const record: StoredConsent = { ...value, version: 1, expiresAt: Date.now() + MAX_AGE }
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record))
    return true
  } catch { return false }
}

export function sameConsent(a: Consent | null, b: Consent | null): boolean {
  return a === null || b === null ? a === b : a.analytics === b.analytics && a.recordings === b.recordings
}

// Only delete known first-party vendor cookies, not login or site preferences.
export function clearVendorStorage(category: keyof Consent) {
  const matches = category === 'analytics'
    ? (name: string) => /^(_ga($|_)|_gid$|_gat($|_)|_gac_)/.test(name)
    : (name: string) => /^(_hj|hjSession|hjActiveViewport|hjViewport|hjRecording|hjIncluded|hjFirstSeen|hjCookie)/i.test(name)
  const host = window.location.hostname
  const domains = ['', host, 'todals.com', '.todals.com'].filter((d) => !d || host === d.replace(/^\./, '') || host.endsWith('.' + d.replace(/^\./, '')))
  const pathParts = window.location.pathname.split('/').filter(Boolean)
  const paths = ['/', ...pathParts.flatMap((_, i) => { const p = '/' + pathParts.slice(0, i + 1).join('/'); return [p, p + '/'] })]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (!matches(name)) continue
    for (const domain of domains) for (const path of paths) {
      document.cookie = `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}${domain ? `; domain=${domain}` : ''}`
    }
  }
  for (const kind of ['localStorage', 'sessionStorage'] as const) {
    try {
      const storage = window[kind]
      for (let i = storage.length - 1; i >= 0; i--) {
        const name = storage.key(i)
        if (name && matches(name)) storage.removeItem(name)
      }
    } catch { /* Browser storage can be unavailable. */ }
  }
}
