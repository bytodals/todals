import Link from 'next/link'
import Image from 'next/image'
import { siteName } from '@/lib/constants'

export function Navbar() {
  return (
    <header className="portfolio-nav portfolio-nav--public">
      <div className="site-shell portfolio-nav__inner">
        <Link href="/" className="portfolio-logo" aria-label={`${siteName} home`}>
          <Image src="/todals-mark.svg" alt="" width={34} height={34} priority />
        </Link>

        <nav className="portfolio-links" aria-label="Primary navigation">
          <Link href="/work">Works</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/shop">Shop</Link>
          </nav>

        <p className="portfolio-nav__availability">
          <span aria-hidden="true">✦</span>
          Open for commissions
        </p>

        <Link href="/contact" className="portfolio-nav__contact">
          Initiate Contact
        </Link>
      </div>
    </header>
  )
}