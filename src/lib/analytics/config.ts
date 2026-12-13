// Public IDs only. Never put access tokens or account secrets here.
const rawGA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? ''
const rawContentsquare = process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID?.trim() ?? ''
export const gaId = /^G-[A-Z0-9]+$/.test(rawGA) ? rawGA : ''
export const contentsquareTagId = /^[a-fA-F0-9]{12,64}$/.test(rawContentsquare) ? rawContentsquare : ''
const rawPinterest = process.env.NEXT_PUBLIC_PINTEREST_TAG_ID?.trim() ?? ''
export const pinterestTagId = /^\d+$/.test(rawPinterest) ? rawPinterest : ''
export const enableVercel = process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true'

export function isPublicPath(path: string) {
  const normalized = path.replace(/\/+$/, '') || '/'
  return ['/', '/about', '/contact', '/links', '/socials', '/work', '/shop', '/privacy'].includes(normalized) || /^\/work\/[^/]+$/.test(normalized)
}

// Even production builds on preview hosts must not collect visitor data.
export function trackingEnabled(hostname: string) {
  return process.env.NODE_ENV === 'production' && ['todals.com', 'www.todals.com'].includes(hostname.toLowerCase())
}
