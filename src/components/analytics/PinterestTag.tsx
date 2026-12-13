"use client"

import { useEffect } from 'react'
import { pinterestTagId, isPublicPath, trackingEnabled } from '@/lib/analytics/config'
import { readConsent } from '@/lib/analytics/consent'
import { markTrackingDocument } from './TrackingBoundary'

type PinTracker = ((...args: unknown[]) => void) & { queue?: unknown[][]; version?: string }
type PinterestWindow = Window & { pintrk?: PinTracker }
let lastPage: string | null = null

export default function PinterestTag({ pathname }: { pathname: string }) {
  useEffect(() => {
    if (!pinterestTagId || !readConsent()?.marketing || !trackingEnabled(window.location.hostname) ||
        !isPublicPath(pathname) || !isPublicPath(window.location.pathname) || pathname !== window.location.pathname) return
    const w = window as PinterestWindow
    markTrackingDocument()
    if (!document.getElementById('todals-pinterest-script')) {
      // Do not install a second Pinterest tag if another integration already owns it.
      if (w.pintrk || document.querySelector('script[src*="s.pinimg.com/ct/core.js"]')) return
      const tracker: PinTracker = (...args) => { tracker.queue!.push(args) }
      tracker.queue = []
      tracker.version = '3.0'
      w.pintrk = tracker
      tracker('load', pinterestTagId)
      const script = document.createElement('script')
      script.id = 'todals-pinterest-script'
      script.async = true
      script.src = 'https://s.pinimg.com/ct/core.js'
      document.head.appendChild(script)
    }
    // One base page event per pathname, including client-side navigation.
    if (w.pintrk && lastPage !== pathname) {
      w.pintrk('page')
      lastPage = pathname
    }
  }, [pathname])
  return null
}
