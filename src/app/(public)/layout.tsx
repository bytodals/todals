import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Footer } from '@/components/public/Footer'
import { Navbar } from '@/components/public/Navbar'
import PrivacyControls from '@/components/analytics/PrivacyControls'
import '../globals.css'
import '@/styles/analytics-privacy.css'

const pinterestCode = process.env.PINTEREST_DOMAIN_VERIFY
export const metadata: Metadata = {
  title: 'Todals',
  description: 'Portfolio and dashboard workspace built with Next.js.',
  ...(pinterestCode ? { verification: { other: { 'p:domain_verify': pinterestCode } } } : {}),
}

// A separate root layout prevents public tracking scripts surviving navigation into private areas.
export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="public-layout">
          <Navbar />
          <main className="public-layout__main">{children}</main>
          <Footer />
          <PrivacyControls />
        </div>
      </body>
    </html>
  )
}
