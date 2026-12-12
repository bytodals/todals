import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/types'

export function CaseStudyCard({ project, index, heading = 'h3' }: { project: Project; index: number; heading?: 'h2' | 'h3' }) {
  const Heading = heading
  return (
    <article className="project-card">
      <p className="project-card__category">[ {String(index + 1).padStart(2, '0')} ] / {project.category}</p>
      <Heading className="project-card__title"><Link href={`/work/${project.slug}`}>{project.title}</Link></Heading>
      {project.image && <Image {...project.image} className="project-card__image" sizes="(max-width: 760px) 100vw, 50vw" />}
      <p className="site-copy">{project.summary}</p>
      
      <div className="project-card__overview">

        <p className="site-kicker">60-second overview</p>

        <dl>{project.overview.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <p className="project-card__status">{project.status} / {project.year}</p>

      <div className="site-actions project-card__actions">

        <Link href={`/work/${project.slug}`} className="site-button site-button--ghost">Read case study <span aria-hidden="true">↗</span></Link>
        {project.links?.map(link => <a key={link.href} href={link.href} className="site-button site-button--ghost">{link.label} ↗</a>)}
      </div>
    </article>
  )
}
