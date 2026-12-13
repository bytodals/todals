import { NextResponse } from 'next/server'
import { SESSION_COOKIE, cookieOptions } from '@/lib/auth'
export async function POST(request: Request) {
  // A POST form avoids triggering logout through link prefetching.
  const response = NextResponse.redirect(new URL('/login', request.url), 303)
  response.cookies.set(SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 })
  return response
}
