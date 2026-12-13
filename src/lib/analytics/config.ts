const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? ''
const hj = process.env.NEXT_PUBLIC_HOTJAR_ID?.trim() ?? ''

export const GA_ID = /^G-[A-Z0-9]+$/i.test(ga) ? ga : null
export const HOTJAR_ID = /^\d+$/.test(hj) && Number.isSafeInteger(Number(hj)) && Number(hj) > 0 ? Number(hj) : null

// NODE_ENV alone is not enough: Vercel preview builds are production builds too.
export function trackingEnabled(): boolean {
  return process.env.NODE_ENV === 'production' &&
    ['todals.com', 'www.todals.com'].includes(window.location.hostname)
}
