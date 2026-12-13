import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { siteUrl } from '@/lib/constants'
import TrackingBoundary from '@/components/analytics/TrackingBoundary'

// Existing website styles
import './globals.css'
import '../styles/public.css'
import '../styles/workspace.css'

// Cookie consent styles
import '../styles/analytics-privacy.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Todals | Johanna Todal — Design & Development',
    template: '%s | Todals',
  },

  description:
    'Portfolio and creative archive of Johanna Todal, UX/UI designer and software developer.',

  openGraph: {
    type: 'website',
    siteName: 'Todals',
    title: 'Todals — Design & Development',
    description: 'Design, technology and human experience.',
  },

  // Optional Pinterest domain verification
  ...(process.env.PINTEREST_DOMAIN_VERIFY
    ? {
        verification: {
          other: {
            'p:domain_verify': process.env.PINTEREST_DOMAIN_VERIFY,
          },
        },
      }
    : {}),
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <TrackingBoundary>
          {children}
        </TrackingBoundary>
      </body>
    </html>
  )
}