import type { ReactNode } from 'react'
import { Footer } from '@/components/public/Footer'
import { Navbar } from '@/components/public/Navbar'
import PrivacyControls from '@/components/analytics/PrivacyControls'

export default function PublicLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="public-layout">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="public-layout__main">
        {children}
      </main>

      <Footer />
      <PrivacyControls />
    </div>
  )
}