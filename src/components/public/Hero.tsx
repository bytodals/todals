import Link from 'next/link'
import Image from 'next/image'

// Keep the original editorial composition. The artwork is decorative,
// and the frame and star texture are already part of the supplied artwork.
export function Hero() {
  return (
    <section className="hero-band" aria-labelledby="hero-title">
      <div className="site-shell public-hero">
        <div className="public-hero__copy">
          <h1 id="hero-title" className="public-hero__title">todals</h1>
          <p className="public-hero__subtitle">Cathedrals, compiled.</p>
          <p className="public-hero__summary">
            UX/UI-focused software engineer building interfaces with the weight
            of stone and the pulse of signal.
          </p>
          <p className="public-hero__detail">
            Design systems, WebGL, and products people feel before they read.
          </p>
          <div className="site-actions">
            <Link href="#work" className="site-button site-button--primary">
              View selected works
            </Link>
            <Link href="/contact" className="public-hero__contact-link">
              Initiate Contact
            </Link>
          </div>
        </div>

        <div className="public-hero__art public-hero__art--glitch">
          <input
            type="checkbox"
            id="hero-glitch-pause"
            className="hero-glitch__pause sr-only"
          />

          {/* Keep the original framed artwork; CSS animates only its copies. */}
          <div className="hero-glitch__stage" aria-hidden="true">
            <Image
              src="/reaper-hero.webp"
              alt=""
              width={276}
              height={448}
              priority
              unoptimized
              sizes="(max-width: 640px) 78vw, (max-width: 1000px) 37vw, 450px"
              className="public-hero__reaper"
            />
          </div>

          <label htmlFor="hero-glitch-pause" className="hero-glitch__control">
            Pause glitch
          </label>
        </div>

        {/* Retain the archival barcode without the old inaccurate coordinates. */}
        <div className="public-hero__metadata">
          <span className="public-hero__barcode" aria-hidden="true" />
          <span>Sweden</span>
          <span>Digital archive</span>
          <span>CODE: 001-VSPR-GTHK</span>
        </div>
      </div>
    </section>
  )
}

const ribbonItems = [
  { text: 'memento mori', style: 'gothic' },
  { text: 'MEMENTO VIVERE', style: 'mono' },
  { text: 'restricted archive', style: 'gothic' },
  { text: 'UX / UI ENGINEERING', style: 'mono' },
] as const

// Two identical sets create the original seamless, continuous marquee.
// A native checkbox pauses motion without JavaScript or another dependency.
export function ArchiveRibbon() {
  return (
    <div className="archive-ribbon">
      <input type="checkbox" id="archive-ribbon-pause" className="archive-ribbon__pause sr-only" />
      <label htmlFor="archive-ribbon-pause" className="archive-ribbon__control">
        <span className="archive-ribbon__pause-label">Pause motion</span>
        <span className="archive-ribbon__resume-label">Resume motion</span>
      </label>
      <div className="archive-ribbon__viewport">
        <div className="archive-ribbon__track">
          {[0, 1].map((set) => (
            <div className="archive-ribbon__set" key={set} aria-hidden={set === 1 ? true : undefined}>
              {ribbonItems.map(({ text, style }) => (
                <span key={text} className={`archive-ribbon__${style}`}>{text}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
