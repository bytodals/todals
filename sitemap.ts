import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/constants'
import { projects } from '@/content/projects'
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/work', '/about', '/contact', '/socials', '/links', ...projects.map(project => `/work/${project.slug}`)].map(path => ({ url: `${siteUrl}${path}` }))
}
