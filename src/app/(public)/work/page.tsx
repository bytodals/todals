import type { Metadata } from 'next'
import { ProjectArchive } from '@/components/public/ProjectArchive'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Design, development and creative projects by Johanna Todal.',
}

export default function WorkPage() {
  return <ProjectArchive />
}