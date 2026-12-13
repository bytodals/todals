'use client'

import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Consent } from '@/lib/analytics/consent'
import GoogleAnalytics from './GoogleAnalytics'
import Hotjar from './Hotjar'

export default function Analytics({ consent }: { consent: Consent }) {
  return <>
    {consent.analytics && <><GoogleAnalytics /><VercelAnalytics /><SpeedInsights /></>}
    {consent.recordings && <Hotjar />}
  </>
}
