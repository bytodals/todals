import Link from 'next/link'
import { CaseStudyCard } from '@/components/public/CaseStudyCard'
import { Hero } from '@/components/public/Hero'
import { SocialProof } from '@/components/public/SocialProof'
import { projects } from '@/lib/constants'

export default function HomePage() {
  return (
    <>
      <Hero
        title="todals"
        subtitle="Cathedrals, compiled."
        summary="UX/UI-focused software engineer building interfaces with the weight of stone and the pulse of signal."
        detail="Design systems, WebGL, and products people feel before they read."
      />

      <div className="archive-ribbon" aria-label="Memento mori. Memento vivere. Restricted archive. UX / UI engineering.">
        <div className="archive-ribbon__track">
          <div className="archive-ribbon__set">
            <span className="archive-ribbon__gothic">memento mori</span>
            <span className="archive-ribbon__mono">MEMENTO VIVERE</span>
            <span className="archive-ribbon__gothic">restricted archive</span>
            <span className="archive-ribbon__mono">UX / UI ENGINEERING</span>
          </div>
          <div className="archive-ribbon__set" aria-hidden="true">
            <span className="archive-ribbon__gothic">memento mori</span>
            <span className="archive-ribbon__mono">MEMENTO VIVERE</span>
            <span className="archive-ribbon__gothic">restricted archive</span>
            <span className="archive-ribbon__mono">UX / UI ENGINEERING</span>
          </div>
        </div>
      </div>

      <section className="site-shell site-section">
        <div className="public-manifesto">
          <div className="public-manifesto__heading">
            <h2>Memento<br /><em>vivere.</em></h2>
            <p className="public-manifesto__translation">[ remember to live ]</p>
          </div>
          <div className="public-manifesto__body">
            <p className="public-manifesto__lead">
              A small corner of the internet for thoughts that refuse to stay in one place.
            </p>
            <p>
              I exist in fragments across screens: thoughts half-formed, observations mid-thought, and the strange tenderness of being visible while still keeping parts of yourself private.
            </p>
            <p>
              This is where those contradictions, curiosities, and works-in-progress get to live.
            </p>
            <Link href="/about" className="site-link site-button--ghost">
             more about me <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="site-shell site-section" id="work">
        <div className="site-shell__heading">
          <div>
                 <h2>Selected works</h2>
          </div>

          <Link href="/work" className="site-link site-button--ghost">
            Enter the archive <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="site-grid site-grid--two">
          {projects.slice(0, 2).map((project) => (
            <CaseStudyCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <SocialProof />

      <section className="site-shell site-section">
        <div className="site-shell__heading">
          <div>
              <h2>Notes from elsewhere</h2>
          </div>
        </div>

        <div className="public-socials">
          <Link href="https://instagram.com/todals" className="social-link">
            Instagram
          </Link>
          <Link href="https://threads.net/@todals" className="social-link">
            Threads
          </Link>
          <Link href="https://tiktok.com/@todals" className="social-link">
            TikTok
          </Link>
             <Link href="https://pinterest.com/bytodals" className="social-link">
            Pinterest
          </Link>
                   <Link href="https://ko-fi.com/todals" className="social-link">
            Ko-fi
          </Link>
        </div>
      </section>

      <section className="site-shell site-section">
        <div className="site-card public-footer-cta">
            <h2>Leave a little<br /><em>room for wonder.</em></h2>
          <p className="site-copy">Have a thought, a question, or something you want to make together? My inbox is open.</p>
          <div className="site-actions">
            <Link href="/contact" className="site-button site-button--primary">Start a conversation <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  )
}