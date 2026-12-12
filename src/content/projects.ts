import type { Project } from '@/types'

// One source of truth for home, archive and case studies. No invented outcomes or metrics.
// These existing entries are explicitly marked as concepts until real evidence is added.
export const projects: Project[] = [
  {
    slug: 'todals', title: 'Todals — Personal Platform', category: 'UX/UI & Development',
    summary: 'A personal portfolio and creator hub with a gothic editorial identity.',
    description: 'Todals brings professional work, personal branding and social links together in one Next.js application.',
    year: '2026', status: 'In development', featured: true,
    tags: ['Next.js', 'React', 'TypeScript', 'CSS', 'UX/UI'],
    overview: [{ label: 'Focus', value: 'Personal branding and portfolio UX' }, { label: 'Implementation', value: 'Next.js App Router, React, TypeScript' }, { label: 'Artifact', value: 'Public site and creator workspace prototype' }],
    sections: [
      { title: 'Context', content: 'The site needs to serve both job applications and a broader creative presence without hiding the portfolio.' },
      { title: 'Design direction', content: 'A dark editorial archive with blackletter typography, clear project summaries and a restrained purple palette.' },
      { title: 'Technical direction', content: 'Shared project data, reusable UI components, responsive CSS and public/private route groups.' },
      { title: 'Next steps', content: 'Validate the redesign on different devices, add real project imagery and connect curated social content.' },
    ],
  },
  {
    slug: 'calm-portfolio-system', title: 'Calm Portfolio System', category: 'Brand / Web',
    summary: 'An editorial portfolio concept designed around readable work and clear contact paths.',
    description: 'A modular portfolio layout intended to keep work approachable and easy to update.',
    year: '2026', status: 'Concept',
    tags: ['Next.js', 'Design system', 'Content strategy'],
    overview: [{ label: 'Focus', value: 'Editorial portfolio UI' }, { label: 'Implementation', value: 'Next.js' }, { label: 'Artifact', value: 'Portfolio layout concept' }],
    sections: [{ title: 'Design intent', content: 'Make project information easy to scan and provide a clear path to contact.' }],
  },
  {
    slug: 'creator-dashboard', title: 'Creator Dashboard', category: 'Product / Planning',
    summary: 'A private workspace concept for planning posts, notes and creative ideas.',
    description: 'A dashboard concept for organizing tasks, drafts and publishing queues.',
    year: '2026', status: 'Concept', featured: true,
    tags: ['Dashboard', 'Workflow', 'Content operations'],
    overview: [{ label: 'Focus', value: 'Creator workflows' }, { label: 'Foundation', value: 'Modular dashboard UI' }, { label: 'Artifact', value: 'Private workspace concept' }],
    sections: [{ title: 'Design intent', content: 'Keep ideas, notes and content planning together in a single workspace.' }],
  },
  {
    slug: 'social-proof-kit', title: 'Social Proof Kit', category: 'Marketing / UI',
    summary: 'Reusable marketing sections for testimonials and trust-building details.',
    description: 'A concept for modular page sections that can be composed into a landing page.',
    year: '2025', status: 'Concept', tags: ['Components', 'Landing page', 'Marketing UI'],
    overview: [{ label: 'Focus', value: 'Marketing components' }, { label: 'Foundation', value: 'Reusable sections' }, { label: 'Artifact', value: 'UI kit concept' }],
    sections: [{ title: 'Design intent', content: 'Explore a consistent component system for presenting credible social proof.' }],
  },
]
