// Curate public content here. Replace null with actual public post permalinks.
// A profile link is not a post URL. No credentials or scraping are needed for embeds.
export type EmbedPlatform = 'Instagram' | 'Threads' | 'TikTok'
export const featuredPosts: Record<EmbedPlatform, string | null> = {
  Instagram: null,
  Threads: null,
  TikTok: 'https://www.tiktok.com/@todals',
}

// Only allow known provider hosts and expected URL shapes before building markup.
export function embedUrl(platform: EmbedPlatform, value: string | null): string | null {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
    const host = url.hostname
    const path = url.pathname
    if (platform === 'Instagram' && ['instagram.com','www.instagram.com'].includes(host) && /^\/(p|reel|tv)\/[\w-]+\/?$/.test(path)) return `https://www.instagram.com${path}`
    if (platform === 'Threads' && ['threads.net','www.threads.net','threads.com','www.threads.com'].includes(host) && /^\/(?:@[\w.]+\/post|t)\/[\w-]+\/?$/.test(path)) return `https://www.threads.com${path}`
    if (platform === 'TikTok' && ['tiktok.com','www.tiktok.com'].includes(host) && /^\/@[\w.]+\/?$/.test(path)) return `https://www.tiktok.com${path.replace(/\/$/,'')}`
  } catch { return null }
  return null
}
