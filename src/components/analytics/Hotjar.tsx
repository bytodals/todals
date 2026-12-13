'use client'

import { useEffect } from 'react'
import { contentsquareTagId, isPublicPath, trackingEnabled } from '@/lib/analytics/config'
import { readConsent } from '@/lib/analytics/consent'
import { markTrackingDocument } from './TrackingBoundary'

// Contentsquare loader (replaces the classic numeric Hotjar tag).
export default function Hotjar() {
  useEffect(() => {
    if (!contentsquareTagId || !readConsent()?.recordings ||
        !trackingEnabled(window.location.hostname) || !isPublicPath(window.location.pathname) ||
        document.getElementById('todals-contentsquare-script')) return
    markTrackingDocument()
    const script = document.createElement('script')
    script.id = 'todals-contentsquare-script'
    script.async = true
    script.src = `https://t.contentsquare.net/uxa/${contentsquareTagId}.js`
    document.head.appendChild(script)
  }, [])
  return null
}
