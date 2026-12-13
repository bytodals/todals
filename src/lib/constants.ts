import type { NavItem, SocialLink } from '@/types'

export const siteName = "Todals"
export const siteUrl = "https://www.todals.com"
// Use one contact address everywhere. Confirm this existing footer address before publishing.
export const contactEmail = "contact@todals.com"
export const navItems: NavItem[] = [
  { href: '/work', label: 'Work' }, { href: '/about', label: 'About' },
  { href: '/socials', label: 'Socials' }, { href: '/contact', label: 'Contact' },
]
export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/todals", description: "Visual stories and everyday fragments." },
  { label: "Threads", href: "https://threads.net/@todals", description: "Thoughts, conversations and observations." },
  { label: "TikTok", href: "https://tiktok.com/@todals", description: "Short-form videos and creative expression." },
  { label: "Pinterest", href: "https://pinterest.com/bytodals", description: "Inspiration and visual collections." },
  { label: "Throne", href: "https://throne.com/todals", description: "Creator wishlist." },
  { label: "Ko-fi", href: "https://ko-fi.com/todals", description: "Support my creative work." },
]
// ! adding the verified CV path and professional profile URLs here later
export const professionalLinks: SocialLink[] = []
export const cvHref: string | null = null
