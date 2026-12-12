import { requireSession } from '@/lib/auth'
import { IdeaVault } from '@/components/dashboard/IdeaVault'
import { Archive } from '@/components/dashboard/Archive'
import { QuickLinks } from '@/components/dashboard/QuickLinks'
import { NotesSpace } from '@/components/dashboard/NotesSpace'


export default function DashboardHomePage() {
  requireSession()
  return (
    <div className="dashboard-home">
         <div className="dashboard-grid">
        <IdeaVault />
        <QuickLinks />
        <NotesSpace />
        <Archive />
      </div>
    </div>
  )
}