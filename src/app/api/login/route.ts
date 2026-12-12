import { NextResponse } from 'next/server'
import { isValidAccessCode, createSession, SESSION_COOKIE, SESSION_TTL, cookieOptions } from '@/lib/auth'

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  const code = body && typeof body === 'object' && 'code' in body ? body.code : null
  if (!isValidAccessCode(code)) return NextResponse.json({ ok: false }, { status: 401 })
  const response = NextResponse.json({ ok: true })
  response.cookies.set(SESSION_COOKIE, createSession(), { ...cookieOptions, maxAge: SESSION_TTL })
  return response
}
