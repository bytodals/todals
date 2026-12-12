"use client"
import { useState } from 'react'
import Link from 'next/link'
import { projects } from '@/content/projects'
import { CaseStudyCard } from '@/components/public/CaseStudyCard'
export function ProjectArchive({ featured = false }: { featured?: boolean }) {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  const visible = projects.filter(p => featured ? p.featured : filter === 'All' || p.category === filter)
  const Heading = featured ? 'h2' : 'h1'
  return (
    <section className="site-shell site-section" id="work" aria-labelledby="work-heading">
      <div className="site-shell__heading"><div>
        <p className="site-kicker">[ Portfolio / {featured ? 'Selected' : 'Archive'} ]</p>
        <Heading id="work-heading">{featured ? 'Selected work' : 'Project archive'}</Heading>
        <p className="site-copy">Design, software development and creative explorations.</p>
      </div>{featured && <Link href="/work" className="site-button site-button--ghost">Enter the archive ↗</Link>}</div>
      {!featured && <div className="site-actions archive-filters" role="group" aria-label="Filter projects">
        {categories.map(category => <button key={category} type="button" className="site-button site-button--ghost" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
      </div>}
      <p className="sr-only" role="status">{visible.length} projects shown</p>
      <div className="project-grid">{visible.map(project => <CaseStudyCard key={project.slug} project={project} index={projects.indexOf(project)} heading={featured ? 'h3' : 'h2'} />)}</div>
      {visible.length === 0 && <p>No projects in this category yet.</p>}
    </section>
  )
}
