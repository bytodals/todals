import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import './globals.css'

export const metadata: Metadata = {
  title: 'Todals',
  description: 'Portfolio and dashboard workspace built with Next.js.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <SpeedInsights />
        {children}
      </body>
    </html>
  )
}