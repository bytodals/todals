import Link from 'next/link'
import { socialLinks } from '@/lib/constants'
import { featuredPosts, type EmbedPlatform } from '@/content/social'
import { SocialEmbed } from './SocialEmbed'

interface SocialHubProps {
  compact?: boolean
}

export function SocialHub({
  compact = false,
}: SocialHubProps) {
  // Adjust heading hierarchy depending on the page.
  const Heading = compact ? 'h2' : 'h1'
  const CardHeading = compact ? 'h3' : 'h2'

  // Keep the homepage focused on the main social platforms.
  const links = compact
    ? socialLinks.slice(0, 3)
    : socialLinks

  return (
    <section
      className="site-shell site-section"
      aria-labelledby="social-heading"
    >
      <div className="site-shell__heading">
        <div>
          <p className="site-kicker">
            [ Elsewhere / Digital fragments ]
          </p>

          <Heading id="social-heading">
            Notes from elsewhere
          </Heading>

          <p className="site-copy">
            Find my creative work, thoughts and everyday
            moments across the internet.
          </p>
        </div>

        {compact && (
          <Link
            className="site-button site-button--ghost"
            href="/socials"
          >
            All platforms ↗
          </Link>
        )}
      </div>

      <div className="social-grid">
        {links.map((link) => (
          <article
            className="social-card"
            key={link.href}
          >
            <CardHeading className="social-card__title">
              {link.label}
            </CardHeading>

            <p>{link.description}</p>

            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="site-button site-button--ghost"
            >
              Visit {link.label} ↗
            </a>

            {/* Only offer third-party embeds on the socials
                page to keep the homepage lightweight. */}
            {!compact &&
              Object.prototype.hasOwnProperty.call(
                featuredPosts,
                link.label
              ) && (
                <SocialEmbed
                  platform={link.label as EmbedPlatform}
                  url={featuredPosts[link.label as EmbedPlatform]}
                />
              )}
          </article>
        ))}
      </div>
    </section>
  )
}