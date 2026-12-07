import { IdeaVault } from '@/components/dashboard/IdeaVault'
import { Archive } from '@/components/dashboard/Archive'
import { QuickLinks } from '@/components/dashboard/QuickLinks'
import { NotesSpace } from '@/components/dashboard/NotesSpace'


export default function DashboardHomePage() {
  return (
    <div className="dashboard-home">
         <main className="dashboard-grid">
        <IdeaVault />
        <QuickLinks />
        <NotesSpace />
        <Archive />
      </main>
    </div>
  )
}