import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const MAX_FIELD_LENGTH = 1500
const WINDOW_MS = 60 * 60 * 1000
const MAX_REQUESTS = 3
const requestsByIp = new Map<string, number[]>()

const requiredFields = ['name', 'age', 'gradeOrYear', 'whatsapp', 'linkedin', 'whyFounder', 'figuredOut', 'commitment'] as const
const allFields = [...requiredFields, 'xHandle', 'website'] as const

type ApplicationPayload = Record<(typeof allFields)[number], string>

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  return forwardedFor?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown'
}

function escapeSlack(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/@/g, '＠')
}

function rateLimitExceeded(ip: string, now: number) {
  const recentRequests = (requestsByIp.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS)
  if (recentRequests.length >= MAX_REQUESTS) {
    requestsByIp.set(ip, recentRequests)
    return true
  }
  recentRequests.push(now)
  requestsByIp.set(ip, recentRequests)
  return false
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: 'Invalid application payload.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  if (typeof input.website === 'string' && input.website.trim()) {
    return NextResponse.json({ ok: true })
  }

  const payload = {} as ApplicationPayload
  for (const field of allFields) {
    const value = input[field]
    if (value !== undefined && typeof value !== 'string') {
      return NextResponse.json({ ok: false, error: 'Invalid application payload.' }, { status: 400 })
    }
    const normalized = typeof value === 'string' ? value.trim() : ''
    if (normalized.length > MAX_FIELD_LENGTH) {
      return NextResponse.json({ ok: false, error: 'A field exceeds the maximum length.' }, { status: 400 })
    }
    payload[field] = normalized
  }

  if (requiredFields.some((field) => !payload[field])) {
    return NextResponse.json({ ok: false, error: 'Please complete all required fields.' }, { status: 400 })
  }
  if (!/^\d{1,2}$/.test(payload.age) || Number(payload.age) < 13 || Number(payload.age) > 30) {
    return NextResponse.json({ ok: false, error: 'Age must be between 13 and 30.' }, { status: 400 })
  }
  if (payload.commitment !== 'YES, 100%' && payload.commitment !== 'NO') {
    return NextResponse.json({ ok: false, error: 'Choose a commitment option.' }, { status: 400 })
  }

  if (rateLimitExceeded(getClientIp(request), Date.now())) {
    return NextResponse.json({ ok: false, error: 'Too many applications. Please try again later.' }, { status: 429 })
  }

  const timestamp = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: true,
  }).format(new Date())

  const slackMessage = [
    '*New Application — THEOFF9 Founder\'s Office Intern*',
    `*Name:* ${escapeSlack(payload.name)}`,
    `*Age:* ${escapeSlack(payload.age)}`,
    `*Class/Year:* ${escapeSlack(payload.gradeOrYear)}`,
    `*WhatsApp:* ${escapeSlack(payload.whatsapp)}`,
    `*LinkedIn:* ${escapeSlack(payload.linkedin)}`,
    `*X:* ${escapeSlack(payload.xHandle || '—')}`,
    `*3-Month Commitment:* ${escapeSlack(payload.commitment)}`,
    `*Why Founder:* ${escapeSlack(payload.whyFounder)}`,
    `*Figured Out Fast:* ${escapeSlack(payload.figuredOut)}`,
    `*Received (IST):* ${timestamp}`,
  ].join('\n')

  const webhookUrl = process.env.APPLY_WEBHOOK_URL
  if (!webhookUrl) {
    console.log(slackMessage)
    return NextResponse.json({ ok: true })
  }

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: slackMessage }),
      signal: AbortSignal.timeout(8000),
    })
    if (!webhookResponse.ok) throw new Error(`Slack webhook returned ${webhookResponse.status}`)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: 'Application delivery failed. Please try again.' }, { status: 502 })
  }
}
