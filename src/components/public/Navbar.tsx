import Link from 'next/link'
import Image from 'next/image'

// Keep the original Todals navigation labels and visual identity.
// About and Socials remain available for the expanded public website.
const links = [
  { href: '/work', label: 'Works' },
  { href: '/about', label: 'About' },
  { href: '/socials', label: 'Socials' },
  { href: '/contact', label: 'Contact' },
  { href: '/shop', label: 'Shop' },
] as const

export function Navbar() {
  return (
    <header className="portfolio-nav portfolio-nav--public">
      <div className="site-shell portfolio-nav__inner">
        <Link href="/" className="portfolio-logo" aria-label="Todals home">
          <Image src="/todals-mark.svg" alt="" width={34} height={34} priority />
        </Link>

        <nav className="portfolio-links" aria-label="Primary navigation">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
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
