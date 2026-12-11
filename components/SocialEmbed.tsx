"use client"
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { navItems, siteName } from '@/lib/constants'

export function Navbar() {
  const path = usePathname()
  return (
    <header className="portfolio-nav">
      <div className="site-shell portfolio-nav__inner">
        <Link href="/" className="portfolio-logo" aria-label={`${siteName} home`}>
          <Image src="/todals-mark.svg" alt="" width={44} height={44} priority />
        </Link>
        <nav className="portfolio-links" aria-label="Primary navigation">
          {navItems.map(item => <Link key={item.href} href={item.href} aria-current={path === item.href || path.startsWith(`${item.href}/`) ? 'page' : undefined}>{item.label}</Link>)}
        </nav>
        <Link href="/contact" className="portfolio-nav__contact site-button site-button--ghost">Let's work together ↗</Link>
      </div>
    </header>
  )
}
