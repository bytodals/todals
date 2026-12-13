'use client'

import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { enableVercel, gaId, contentsquareTagId, pinterestTagId, isPublicPath, trackingEnabled } from '@/lib/analytics/config'
import type { Consent } from '@/lib/analytics/consent'
import GoogleAnalytics from './GoogleAnalytics'
import Hotjar from './Hotjar'
import PinterestTag from './PinterestTag'

export default function Analytics({ consent, pathname }: { consent: Consent; pathname: string }) {
  if (typeof window === 'undefined' || !trackingEnabled(window.location.hostname) || !isPublicPath(pathname)) return null
  return <>
    {consent.analytics && Boolean(gaId) && <GoogleAnalytics />}
    {consent.analytics && enableVercel && <><VercelAnalytics /><SpeedInsights /></>}
    {consent.recordings && Boolean(contentsquareTagId) && <Hotjar />}
    {consent.marketing && Boolean(pinterestTagId) && <PinterestTag pathname={pathname} />}
  </>
}
