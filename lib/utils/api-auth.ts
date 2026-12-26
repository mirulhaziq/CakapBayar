import { timingSafeEqual } from 'node:crypto'

/**
 * Server-to-server check. INTERNAL_API_KEY must never be sent to the browser.
 * When the key is not configured, every request is refused.
 */
export function verifyApiKey(request: Request): boolean {
  const expectedKey = process.env.INTERNAL_API_KEY
  const apiKey =
    request.headers.get('x-api-key') ||
    request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')

  if (!expectedKey || !apiKey) return false

  const expected = Buffer.from(expectedKey)
  const received = Buffer.from(apiKey)
  return expected.length === received.length && timingSafeEqual(expected, received)
}

/**
 * For routes the app's own pages call: accepts a valid key, or a request from the same site.
 * This stops other websites using the routes through a visitor's browser. It is not a login:
 * a script can send any Origin header, so these routes still need user accounts to be private.
 */
export function verifyAppRequest(request: Request): boolean {
  if (verifyApiKey(request)) return true

  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (!origin || !host) return false

  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}
