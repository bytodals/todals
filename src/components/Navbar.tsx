import Link from 'next/link'
import { contactEmail, professionalLinks, siteName, socialLinks } from '@/lib/constants'
export function Footer() {
  return <footer className="site-shell site-footer">
    <div><p>© {new Date().getFullYear()} {siteName}</p><p className="muted">Memento vivere.</p></div>
    <nav aria-label="Footer navigation" className="site-footer__links">
      {[...socialLinks, ...professionalLinks].map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      <a href={`mailto:${contactEmail}`}>Email</a><Link href="/links">All links</Link><Link href="/login">Workspace</Link>
    </nav>
  </footer>
}
