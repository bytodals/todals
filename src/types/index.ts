export type NavItem = {
  href: string
  label: string
}

export type SocialLink = {
  label: string
  href: string
  description?: string
}

export type ProjectCategory =
  | 'Brand / Web'
  | 'Product / Planning'
  | 'Marketing / UI'
  | 'UX/UI & Development'

export type ProjectOverview = {
  label: string
  value: string
}

export type ProjectLink = {
  label: string
  href: string
}

export type ProjectImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type CaseStudySection = {
  title: string
  content: string
}

// Shared project structure used by the homepage,
// portfolio archive and individual case study pages.
export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  summary: string
  description: string
  year: string
  tags: string[]
  status: string
  featured?: boolean
  overview: ProjectOverview[]
  sections: CaseStudySection[]
  links?: ProjectLink[]
  image?: ProjectImage
}