import type { Metadata } from 'next'
import Link from 'next/link'
import { contactEmail } from '@/lib/constants'
export const metadata: Metadata = { title: 'Contact', description: 'Contact Johanna Todal about employment or creative collaborations.' }
export default function ContactPage() { return <section className="site-shell site-section prose-page">
  <p className="site-kicker">[ Initiate contact ]</p><h1>Let's work together.</h1><p>I'm interested in UX/UI and software development opportunities, as well as creative collaborations. Tell me a little about what you have in mind.</p>
  <div className="site-actions"><a className="site-button site-button--primary" href={`mailto:${contactEmail}?subject=Employment%20opportunity`}>Employment inquiry ↗</a><a className="site-button site-button--ghost" href={`mailto:${contactEmail}?subject=Creative%20collaboration`}>Collaboration inquiry ↗</a></div>
  <p><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><Link href="/socials" className="site-link">Find me elsewhere ↗</Link>
</section> }
