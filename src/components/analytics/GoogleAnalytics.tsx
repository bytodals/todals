'use client'

import { useEffect } from 'react'
import { gaId, isPublicPath, trackingEnabled } from '@/lib/analytics/config'

import { readConsent } from '@/lib/analytics/consent'
import { markTrackingDocument } from './TrackingBoundary'

type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }

export function disableGoogleAnalytics() {
  if (gaId) Object.assign(window, { [`ga-disable-${gaId}`]: true })
}

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!gaId || !readConsent()?.analytics || !trackingEnabled(window.location.hostname) || !isPublicPath(window.location.pathname) || document.getElementById('todals-ga-script')) return
    markTrackingDocument()
    const w = window as GoogleWindow
    w.dataLayer = w.dataLayer || []
    // Google's queue expects the arguments object, not a nested array.
    w.gtag = function () { w.dataLayer!.push(arguments) }
    w.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    })
    w.gtag('js', new Date())
    w.gtag('config', gaId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })
    // GA4 Enhanced Measurement handles client-side public navigation. No duplicate manual pageviews.
    const script = document.createElement('script')
    script.id = 'todals-ga-script'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
    document.head.appendChild(script)
  }, [])
  return null
}
