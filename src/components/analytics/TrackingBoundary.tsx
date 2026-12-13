'use client'

import { usePathname } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { gaId, isPublicPath } from '@/lib/analytics/config'

// Public -> private links use normal document navigation. This is a fallback for
// future programmatic SPA navigation: do not render private content in a document
// that has run a tracking vendor. Hotjar must also be URL-restricted in its dashboard.
let trackingDocument = false
export function markTrackingDocument() { trackingDocument = true }

export default function TrackingBoundary({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const blocked = trackingDocument && !isPublicPath(pathname ?? '')
  useEffect(() => {
    if (blocked) {
      if (gaId) Object.assign(window, { [`ga-disable-${gaId}`]: true })
      window.location.reload()
    }
  }, [blocked])
  return blocked ? null : <>{children}</>
}
