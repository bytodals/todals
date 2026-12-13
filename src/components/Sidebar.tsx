'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
  { href: '/', label: 'Portfolio' },
  { href: '/dashboard', label: 'Home' },
  { href: '/dashboard/content', label: 'Content' },
  { href: '/dashboard/links', label: 'Links' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="dashboard-layout__sidebar">
      <Link
        className="dashboard-sidebar__brand"
        href="/dashboard"
      >
        <span
          className="dashboard-sidebar__mark"
          aria-hidden="true"
        >
          T
        </span>

        <span className="dashboard-sidebar__identity">
          <strong>Todals</strong>
          <span>Workspace</span>
        </span>
      </Link>

      <nav
        className="dashboard-nav"
        aria-label="Dashboard navigation"
      >
        {items.map((item) =>
          item.href === '/' ? (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === item.href ? 'page' : undefined
              }
            >
              {item.label}
            </Link>
          )
        )}
      </nav>

      <Link
        className="dashboard-nav__logout"
        href="/login"
      >
        Log out
      </Link>
    </aside>
  )
}