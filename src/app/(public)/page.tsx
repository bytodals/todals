import Link from 'next/link'
import { Hero, ArchiveRibbon } from '@/components/public/Hero'
import { ProjectArchive } from '@/components/public/ProjectArchive'
import { SocialHub } from '@/components/public/SocialHub'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ArchiveRibbon />

      {/* transition from the hero into Memento vivere. */}
      <section className="site-shell site-section" aria-labelledby="manifesto-heading">
        <div className="public-manifesto">
          <div className="public-manifesto__heading">
            <h2 id="manifesto-heading">Memento<br /><em>vivere.</em></h2>
            <p className="public-manifesto__translation">[ remember to live ]</p>
          </div>
          <div className="public-manifesto__body">
            <p className="public-manifesto__lead">
              A small corner of the internet for thoughts that refuse to stay in one place.
            </p>
            <p>
              I exist in fragments across screens: thoughts half-formed,
              observations mid-thought, and the strange tenderness of being
              visible while still keeping parts of yourself private.
            </p>
            <p>
              This is where those contradictions, curiosities, and works-in-progress get to live.
            </p>
            <Link href="/about" className="site-link site-button--ghost">
              More about me <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <ProjectArchive featured />

      <section className="site-shell site-section" aria-labelledby="capabilities-heading">
        <p className="site-kicker">[ Practice / 01–03 ]</p>
        <h2 id="capabilities-heading">What I do</h2>
        <div className="capability-grid">
          <article><h3>Design</h3><p>UX research, user journeys, UI design and reusable design systems.</p></article>
          <article><h3>Development</h3><p>React, TypeScript, responsive interfaces and maintainable components.</p></article>
          <article><h3>Creativity</h3><p>Visual storytelling, personal branding and digital experimentation.</p></article>
        </div>
      </section>

      <SocialHub compact />

      <section className="site-shell site-section">
        <div className="site-card public-footer-cta">
          <p className="site-kicker">[ Opportunities ]</p>
          <h2>Leave a little<br /><em>room for wonder.</em></h2>
          <p>Interested in working together? I'm open to roles and creative collaborations.</p>
          <Link className="site-button site-button--primary" href="/contact">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}
