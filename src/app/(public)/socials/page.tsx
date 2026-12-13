import type { Metadata } from 'next'
import { SocialHub } from "@/components/public/SocialHub"

export const metadata: Metadata = {
  title: 'Socials',
  description:
    'Find Todals on Instagram, Threads, TikTok and other platforms.',
}

export default function SocialsPage() {
  return <SocialHub />
}