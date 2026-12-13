import type { Metadata } from 'next'
import { requireSession } from '@/lib/auth'
import type { ReactNode } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = { robots: { index: false, follow: false } }

export default function DashboardLayout({ children }: { children: ReactNode }) {
  requireSession()
  return (
    <div className="dashboard-layout">
      <div className="dashboard-layout__frame">
        <Sidebar />
        <main className="dashboard-layout__main">
                   {children}
        </main>
      </div>
    </div>
  )
}