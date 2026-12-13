import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Todals',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="auth-layout">
          <main className="auth-layout__main">{children}</main>
        </div>
      </body>
    </html>
  )
}
