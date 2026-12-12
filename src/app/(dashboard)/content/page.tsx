import { requireSession } from '@/lib/auth'
export default function DashboardContentPage() {
  requireSession()
  return (
    <section className="dashboard-module-stack">
      <article className="dashboard-card">
          <h2>Drafts</h2>
      </article>
    </section>
  )
}