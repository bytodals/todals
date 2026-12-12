import { createHmac, timingSafeEqual, createHash } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const SESSION_COOKIE = 'todals_session'
export const SESSION_TTL = 60 * 60 * 8
const secret = () => process.env.SESSION_SECRET ?? ''
const hash = (value: string) => createHash('sha256').update(value).digest()

export function isValidAccessCode(code: unknown) {
  const expected = process.env.PERSONAL_ACCESS_CODE ?? ''
  return typeof code === 'string' && code.length <= 512 && expected.length >= 16 && secret().length >= 32 && timingSafeEqual(hash(code), hash(expected))
}
function signature(value: string) {
  // Include the access code hash so rotating either secret invalidates old sessions.
  return createHmac('sha256', secret()).update(`${value}.${hash(process.env.PERSONAL_ACCESS_CODE ?? '').toString('hex')}`).digest('hex')
}
export function createSession() {
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_TTL)
  return `${expires}.${signature(expires)}`
}
export function hasSession() {
  const value = cookies().get(SESSION_COOKIE)?.value ?? ''
  if (secret().length < 32 || (process.env.PERSONAL_ACCESS_CODE ?? '').length < 16 || !/^\d{1,12}\.[a-f0-9]{64}$/.test(value)) return false
  const [expires, sig] = value.split('.')
  const now = Math.floor(Date.now()/1000)
  return Number(expires) > now && Number(expires) <= now + SESSION_TTL && timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(signature(expires), 'hex'))
}
// Check on each protected page (layouts alone may remain cached during navigation).
export function requireSession() { if (!hasSession()) redirect('/login') }
export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/' }
