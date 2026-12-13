export type Consent = { analytics: boolean; recordings: boolean; marketing: boolean }
export const DENIED: Consent = { analytics: false, recordings: false, marketing: false }
export const CONSENT_KEY = 'todals.privacy.v3'
export const CONSENT_TTL = 180 * 24 * 60 * 60 * 1000

export function parseConsent(raw: string | null, now = Date.now()): Consent | null {
  if (!raw) return null
  try {
    const value = JSON.parse(raw)
    if (value?.version !== 3 || typeof value.analytics !== 'boolean' || typeof value.recordings !== 'boolean' || typeof value.marketing !== 'boolean' || !Number.isFinite(value.savedAt) || value.savedAt > now || now - value.savedAt >= CONSENT_TTL) return null
    return { analytics: value.analytics, recordings: value.recordings, marketing: value.marketing }
  } catch { return null }
}
export function readConsent(): Consent | null {
  try { return parseConsent(window.localStorage.getItem(CONSENT_KEY)) } catch { return null }
}
export function writeConsent(value: Consent): boolean {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ version: 3, savedAt: Date.now(), ...value }))
    return true
  } catch { return false }
}
export function revoked(before: Consent, after: Consent) {
  return (before.analytics && !after.analytics) || (before.recordings && !after.recordings) || (before.marketing && !after.marketing)
}

// Best-effort cleanup of known first-party vendor storage; cannot erase vendor-side data
// or cookies belonging to third-party domains.
export function clearVendorStorage(value: Consent) {
  const matches = (key: string) => (!value.analytics && /^(?:_ga(?:$|_)|_gid$|_gat(?:$|_))/.test(key)) || (!value.recordings && (/^(?:_hj|_?cs_)/i.test(key) && key !== '_cs_optout')) || (!value.marketing && /^_(?:pin_|pinterest)/i.test(key))
  try {
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim()
      if (!matches(name)) continue
      for (const domain of ['', 'todals.com', '.todals.com', window.location.hostname]) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}`
      }
    }
  } catch { /* Continue with storage cleanup even if cookies are blocked. */ }
  for (const type of ['localStorage', 'sessionStorage'] as const) {
    try {
      const storage = window[type]
      for (let i = storage.length - 1; i >= 0; i--) {
        const key = storage.key(i)
        if (key && matches(key)) storage.removeItem(key)
      }
    } catch { /* Storage may be blocked by browser policy. */ }
  }
}
