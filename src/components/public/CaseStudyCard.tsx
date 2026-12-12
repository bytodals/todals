import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '@/types'
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal, AwaitedReactNode } from 'react'

interface CaseStudyCardProps {
  project: Project
  index: number
  heading?: 'h2' | 'h3'
}

export function CaseStudyCard({
  project,
  index,
  heading = 'h3',
}: CaseStudyCardProps) {
  // Maintain the correct heading hierarchy on both
  // the homepage and the full portfolio page.
  const Heading = heading

  const projectUrl = `/work/${project.slug}`
  const projectNumber = String(index + 1).padStart(2, '0')

  return (
    <article className="project-card">

      {/* Project number and category */}
      <p className="project-card__category">
        [ {projectNumber} ] / {project.category}
      </p>

      {/* Project title */}
      <Heading className="project-card__title">
        <Link href={projectUrl}>
          {project.title}
        </Link>
      </Heading>

      {/* Only render an image when one is configured. */}
      {project.image && (
        <Image
          {...project.image}
          className="project-card__image"
          sizes="(max-width: 760px) 100vw, 50vw"
        />
      )}

      {/* Short project introduction */}
      <p className="site-copy">
        {project.summary}
      </p>

      {/* Structured overview for quick portfolio browsing. */}
      <div className="project-card__overview">
        <p className="site-kicker">
          60-second overview
        </p>

        <dl>
          {project.overview.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Project metadata */}
      <p className="project-card__status">
        {project.status} / {project.year}
      </p>

      {/* Case study and optional external resources */}
      <div className="site-actions project-card__actions">
        <Link
          href={projectUrl}
          className="site-button site-button--ghost"
        >
          Read case study
          {' '}
          <span aria-hidden="true">↗</span>
        </Link>

        {project.links?.map((link: { href: Key | null | undefined; label: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined }) => (
          <a
            key={link.href}
            href={typeof link.href === 'string' ? link.href : undefined}
            className="site-button site-button--ghost"
          >
            {link.label}
            {' '}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </article>
  )
}