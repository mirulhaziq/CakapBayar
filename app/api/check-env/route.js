import { NextResponse } from 'next/server'

/**
 * GET /api/check-env
 * Public endpoint (no API key required) to diagnose deployment config.
 * Returns whether INTERNAL_API_KEY is set. Never returns the key.
 */
export async function GET() {
  const apiKeyConfigured = !!process.env.INTERNAL_API_KEY
  return NextResponse.json({ apiKeyConfigured })
}
