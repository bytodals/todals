import type { Metadata } from 'next'
import Link from 'next/link'
import { socialLinks, professionalLinks } from '@/lib/constants'
export const metadata: Metadata = { title: 'Links', description: 'All official Todals links in one place.' }
export default function LinksPage() { return <section className="site-shell site-section prose-page"><p className="site-kicker">[ Connections ]</p><h1>Find me elsewhere</h1><p>Design, technology and creative fragments.</p><div className="link-list"><Link className="site-button site-button--primary" href="/work">Portfolio ↗</Link>{[...socialLinks,...professionalLinks].map(link => <a key={link.href} href={link.href} className="site-button site-button--ghost">{link.label} ↗</a>)}<Link className="site-button site-button--ghost" href="/contact">Contact ↗</Link></div></section> }
