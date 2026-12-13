import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { projects } from "@/content/projects"

type Props = { params: { slug: string } }
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(p => p.slug === params.slug)
  return project ? { title: project.title, description: project.summary } : { title: 'Project not found' }
}
export default function CaseStudyPage({ params }: Props) {
  const project = projects.find(p => p.slug === params.slug)
  if (!project) notFound()
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className="site-shell site-section case-study">
    <Link href="/work" className="site-link">← Back to archive</Link>
    <p className="site-kicker">[ Case study / {project.status} / {project.year} ]</p>
    <h1>{project.title}</h1><p className="site-copy">{project.description}</p>
    {project.image && <Image {...project.image} className="project-card__image" sizes="100vw" />}
    <div className="project-card__overview"><dl>{project.overview.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></div>
    {project.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.content}</p></section>)}
    <section><h2>Tools and disciplines</h2><ul className="tag-list">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></section>
    {project.status === 'Concept' && <p className="site-copy">This is a concept entry; measured outcomes and project evidence are not yet published.</p>}
    {project.links?.map(link => <a className="site-button site-button--ghost" key={link.href} href={link.href}>{link.label} ↗</a>)}
    <div className="case-study__next"><span>Next project</span><Link href={`/work/${next.slug}`}>{next.title} ↗</Link></div>
  </article>
}
