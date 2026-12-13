'use client'

import { useEffect } from 'react'
import { GA_ID } from '@/lib/analytics/config'

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }

export function disableGoogleAnalytics() {
  if (GA_ID) (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true
}

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID || document.getElementById('todals-ga4')) return
    const w = window as GoogleWindow
    ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = false
    w.dataLayer = w.dataLayer || []
    w.gtag = function () { w.dataLayer!.push(arguments) }
    w.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    })
    w.gtag('consent', 'update', { analytics_storage: 'granted' })
    w.gtag('js', new Date())
    // GA4 Enhanced Measurement handles App Router history changes.
    w.gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
    const script = document.createElement('script')
    script.id = 'todals-ga4'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)
  }, [])
  return null
}
