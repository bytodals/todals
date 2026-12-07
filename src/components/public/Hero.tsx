import Link from 'next/link'
import Image from 'next/image'

type HeroProps = {
  title: string
  summary: string
  eyebrow?: string
}

export function Hero({ title, summary, eyebrow = 'WELCOME' }: HeroProps) {
  return (
    <section className="public-hero site-shell">
      <div className="public-hero__copy">
        <div className="portfolio-tag">
          <span className="portfolio-tag__dot" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="public-hero__title">{title}</h1>
        <p className="public-hero__summary">{summary}</p>

        <div className="site-actions">
          <Link href="#work" className="site-button site-button--primary">
            Explore the archive <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/contact" className="site-button site-button--ghost">
            Get in touch
          </Link>
        </div>
         </div>

      <div className="public-hero__art" aria-hidden="true">
        <Image
          src="/reaper.png"
          alt=""
          fill
          priority
          unoptimized
          sizes="(max-width: 680px) 90vw, 40vw"
          className="public-hero__reaper"
        />
      </div>
    </section>
  )
}