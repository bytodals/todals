'use client'
import { useState } from 'react'
import { embedUrl, type EmbedPlatform } from '@/content/social'

export function SocialEmbed({ platform, url }: { platform: EmbedPlatform; url: string | null }) {
  const [enabled, setEnabled] = useState(false)
  const safe = embedUrl(platform, url)
  if (!safe) return null
  // Use only canonical, validated URLs. Provider code runs in an isolated frame,
  // not in the parent document where it could access the site's DOM or session.
  const markup = platform === 'Instagram'
    ? `<blockquote class="instagram-media" data-instagram-permalink="${safe}" data-instagram-version="14"><a href="${safe}">View on Instagram</a></blockquote><script async src="https://www.instagram.com/embed.js"></script>`
    : platform === 'Threads'
      ? `<blockquote class="text-post-media" data-text-post-permalink="${safe}" data-text-post-version="0" id="ig-tp-${safe.split('/').filter(Boolean).pop()}"><a href="${safe}">View on Threads</a></blockquote><script async src="https://www.threads.com/embed.js"></script>`
      : `<blockquote class="tiktok-embed" cite="${safe}" data-unique-id="${safe.split('@')[1]}" data-embed-type="creator"><section><a href="${safe}">View on TikTok</a></section></blockquote><script async src="https://www.tiktok.com/embed.js"></script>`
  return <div className="social-embed">
    {!enabled ? <><p className="site-copy">Loading this preview connects to {platform} and may share device information or use cookies.</p><button className="site-button site-button--ghost" type="button" onClick={() => setEnabled(true)}>Load {platform} preview</button></> : <>
      <button className="site-button site-button--ghost" type="button" onClick={() => setEnabled(false)}>Hide preview</button>
      <iframe title={`${platform} preview`} height={platform === 'Threads' ? 450 : 650} sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" referrerPolicy="no-referrer" srcDoc={`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0;font:16px system-ui}blockquote{margin:0;max-width:100%}a{color:#37204c}</style>${markup}</html>`} />
      <a href={safe} target="_blank" rel="noopener noreferrer" className="site-link">Open directly ↗</a>
    </>}
  </div>
}
