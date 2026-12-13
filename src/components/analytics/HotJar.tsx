'use client'

import { useEffect } from 'react'
import { HOTJAR_ID } from '@/lib/analytics/config'

type HotjarFunction = ((...args: unknown[]) => void) & { q?: unknown[] }
type HotjarWindow = Window & { hj?: HotjarFunction; _hjSettings?: { hjid: number; hjsv: number } }

export default function Hotjar() {
  useEffect(() => {
    if (!HOTJAR_ID || document.getElementById('todals-hotjar')) return
    const w = window as HotjarWindow
    w.hj = w.hj || function () {
      const hj = w.hj!
      ;(hj.q = hj.q || []).push(arguments)
    }
    w._hjSettings = { hjid: HOTJAR_ID, hjsv: 6 }
    const script = document.createElement('script')
    script.id = 'todals-hotjar'
    script.async = true
    script.src = `https://static.hotjar.com/c/hotjar-${HOTJAR_ID}.js?sv=6`
    document.head.appendChild(script)
  }, [])
  return null
}
