import Link from 'next/link'
import Image from 'next/image'

type HeroProps = {
  title: string
  subtitle: string
  summary: string
  detail: string
}

export function Hero({ title, subtitle, summary, detail }: HeroProps) {
  return (
    <section className="public-hero site-shell">
      <div className="public-hero__copy">
        <h1 className="public-hero__title">{title}</h1>
        <h2 className="public-hero__subtitle">{subtitle}</h2>
        <p className="public-hero__summary">{summary}</p>
        <p className="public-hero__detail">{detail}</p>

        <div className="site-actions">
          <Link href="#work" className="site-button site-button--primary">
            View selected works
          </Link>
          <Link href="/contact" className="public-hero__contact-link">
            Initiate Contact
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
          sizes="(max-width: 900px) 90vw, 50vw"
          className="public-hero__reaper"
        />
      </div>

      <div
        className="public-hero__metadata"
        role="group"
        aria-label="Based between Tokyo and Berlin"
      >
        <span className="public-hero__barcode" aria-hidden="true" />
        <span>35.6762°N Tokyo</span>
        <span>52.5200°N Berlin</span>
        <span className="public-hero__code">Code: 001-VSPR-GTHK</span>
      </div>
    </section>
  )
}