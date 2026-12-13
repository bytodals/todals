'use client'

import { useState } from 'react'
import { embedUrl, type EmbedPlatform } from '@/content/social'

interface SocialEmbedProps {
  platform: EmbedPlatform
  url: string | null
}

export function SocialEmbed({
  platform,
  url,
}: SocialEmbedProps) {
  const [enabled, setEnabled] = useState(false)

  // Validate the URL before passing it to a third-party embed.
  const safe = embedUrl(platform, url)

  // Platforms without configured content only show their profile link.
  if (!safe) return null

  // Each platform requires its own embed markup and script.
  const markup =
    platform === 'Instagram'
      ? `
        <blockquote
          class="instagram-media"
          data-instagram-permalink="${safe}"
          data-instagram-version="14"
        >
          <a href="${safe}">View on Instagram</a>
        </blockquote>

        <script
          async
          src="https://www.instagram.com/embed.js"
        ></script>
      `
      : platform === 'Threads'
        ? `
          <blockquote
            class="text-post-media"
            data-text-post-permalink="${safe}"
            data-text-post-version="0"
            id="ig-tp-${safe.split('/').filter(Boolean).pop()}"
          >
            <a href="${safe}">View on Threads</a>
          </blockquote>

          <script
            async
            src="https://www.threads.com/embed.js"
          ></script>
        `
        : `
          <blockquote
            class="tiktok-embed"
            cite="${safe}"
            data-unique-id="${safe.split('@')[1]}"
            data-embed-type="creator"
          >
            <section>
              <a href="${safe}">View on TikTok</a>
            </section>
          </blockquote>

          <script
            async
            src="https://www.tiktok.com/embed.js"
          ></script>
        `

  // Isolate third-party scripts from the main application.
  const embedDocument = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        >

        <style>
          body {
            margin: 0;
            font: 16px system-ui, sans-serif;
          }

          blockquote {
            margin: 0;
            max-width: 100%;
          }

          a {
            color: #37204c;
          }
        </style>
        <script defer src="https://t.contentsquare.net/uxa/790d7caeadd12.js"></script>


      </head>

      <body>
        ${markup}
      </body>
    </html>
  `

  return (
    <div className="social-embed">
      {!enabled ? (
        <>
          {/* Third-party content is only loaded after user interaction. */}
          <p className="site-copy">
            Loading this preview connects to {platform} and
            may share device information or use cookies.
          </p>

          <button
            className="site-button site-button--ghost"
            type="button"
            onClick={() => setEnabled(true)}
          >
            Load {platform} preview
          </button>
        </>
      ) : (
        <>
         
          {/* Sandboxing restricts access to the parent application. */}
          <iframe
            title={`${platform} preview`}
            height={platform === 'Threads' ? 450 : 650}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            srcDoc={embedDocument}
          />

          {/* Provide a fallback if the embedded content fails. */}
          <a
            href={safe}
            target="_blank"
            rel="noopener noreferrer"
            className="site-link"
          >
            Open directly ↗
          </a>
        </>
      )}
    </div>
  )
}