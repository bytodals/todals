import type { ReactNode } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'

export default function DashboardLayout({ children }: { children: ReactNode }) {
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