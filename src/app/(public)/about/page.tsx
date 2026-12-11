import type { Metadata } from 'next'
import Link from 'next/link'
import { cvHref, professionalLinks } from '@/lib/constants'
export const metadata: Metadata = { title: 'About', description: 'Meet Johanna Todal, UX/UI designer and software developer.' }
export default function AboutPage() { return <section className="site-shell site-section prose-page">
  <p className="site-kicker">[ The person behind the pixels ]</p><h1>About me</h1>
  <p>I'm Johanna Todal, a UX/UI designer and software developer based in Sweden. I enjoy exploring the intersection of technology, creativity and human experience.</p>
  <h2>My approach</h2><p>I care about intentional interfaces, accessibility and making digital experiences feel human. My work spans research, design systems and frontend implementation.</p>
  <h2>Beyond the work</h2><p>Todals is my own little corner of the internet — a portfolio, creative archive and space for experimentation.</p>
  <div className="site-actions">{cvHref && <a className="site-button site-button--ghost" href={cvHref}>View CV ↗</a>}{professionalLinks.map(link => <a key={link.href} className="site-button site-button--ghost" href={link.href}>{link.label} ↗</a>)}<Link href="/work" className="site-button site-button--primary">Explore my work</Link></div>
</section> }
