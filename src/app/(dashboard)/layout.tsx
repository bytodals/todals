import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Todals',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="dashboard-layout">
          <div className="dashboard-layout__frame">
            <Sidebar />
            <main className="dashboard-layout__main">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
