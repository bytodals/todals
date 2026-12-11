import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="hero-band" aria-labelledby="hero-title">
      <div className="site-shell public-hero">
        <div className="public-hero__copy">
          <p className="site-kicker">[ Designer / Developer / Digital creative ]</p>
          <h1 id="hero-title" className="public-hero__title">todals</h1>
          <p className="public-hero__subtitle">Cathedrals, compiled.</p>
          <p className="public-hero__summary">I'm Johanna Todal — a UX/UI designer and software developer building thoughtful digital experiences with personality and purpose.</p>
          <p className="site-copy">Based in Sweden · Open to employment and collaborations.</p>
          <div className="site-actions">
            <Link href="#work" className="site-button site-button--primary">Explore my work ↗</Link>
            <Link href="/contact" className="site-button site-button--ghost">Initiate contact</Link>
          </div>
        </div>
        {/* Decorative art is isolated from copy so it never blocks text or interaction. */}
        <div className="public-hero__art" aria-hidden="true">
          <div className="public-hero__frame"><Image src="/reaper.png" alt="" fill priority sizes="(max-width: 760px) 70vw, 36vw" className="public-hero__reaper" /></div>
          <span className="public-hero__art-label">[ FIG. 01 / MEMENTO MORI ]</span>
        </div>
        <div className="public-hero__metadata"><span className="public-hero__barcode" aria-hidden="true" /><span>Sweden / Digital archive</span></div>
      </div>
    </section>
  )
}
