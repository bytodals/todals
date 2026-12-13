import type { Metadata } from 'next'
import { contactEmail } from '@/lib/constants'

export const metadata: Metadata = { title: 'Privacy' }

export default function PrivacyPage() {
  return <section className="site-shell site-section prose-page">
    <p className="site-kicker">[ Privacy ]</p>
    <h1>Privacy &amp; cookies</h1>
    <p>Optional measurement tools are disabled by default. You can change your choices at any time using Cookie settings at the bottom of the public website.</p>
    <h2>Essential storage</h2>
    <p>The website stores privacy preferences in your browser and uses a session cookie for private workspace access.</p>
    <h2>Optional analytics</h2>
    <p>If enabled by you and configured on the website, Google Analytics and Vercel Analytics / Speed Insights help measure traffic and performance. They may process page activity, browser and device information, and technical connection data.</p>
    <h2>Optional UX research</h2>
    <p>With your permission, Contentsquare may record interactions with public pages and produce heatmaps and session recordings. The login and private workspace are not intended to be recorded.</p>
    <h2>Optional marketing</h2>
    <p>With your permission, the Pinterest tag measures page visits and advertising performance. Pinterest may receive page activity, browser and device information, and connection data. This integration does not explicitly send your email address or use a fallback tracking pixel.</p>
    <h2>External services</h2>
    <p>Social media previews load only when you activate them. External websites have their own privacy policies. This site also uses externally hosted fonts.</p>
    <h2>Manage your choices</h2>
    <p>Rejecting or withdrawing optional consent stops new tracking in a fresh document. It does not automatically delete data already collected by a provider. You can also clear browser storage.</p>
    <p>For privacy questions or requests, contact <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
  </section>
}
