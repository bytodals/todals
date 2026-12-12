import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { siteUrl } from '@/lib/constants'
import "./globals.css"
import "../styles/public.css"
import "../styles/workspace.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Todals | Johanna Todal — Design & Development', template: '%s | Todals' },
  description: 'Portfolio and creative archive of Johanna Todal, UX/UI designer and software developer.',
  openGraph: { type: 'website', siteName: 'Todals', title: 'Todals — Design & Development', description: 'Design, technology and human experience.' },
}
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}{process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true' && <><Analytics /><SpeedInsights /></>}</body></html>
}
