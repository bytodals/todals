import { requireSession } from '@/lib/auth'
import { QuickLinks } from '@/components/dashboard/QuickLinks'
export default function DashboardLinksPage() { requireSession(); return <QuickLinks /> }
