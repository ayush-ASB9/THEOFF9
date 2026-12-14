import { NextRequest, NextResponse } from 'next/server';

// In-memory rate limit store (best effort: each serverless instance keeps its own)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_SUBMISSIONS = 10;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }
  return 'unknown';
}

function checkRateLimit(ip: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    return { limited: false, retryAfterSeconds: 0 };
  }

  if (record.count >= RATE_LIMIT_MAX_SUBMISSIONS) {
    return { limited: true, retryAfterSeconds: Math.max(1, Math.ceil((record.resetTime - now) / 1000)) };
  }

  return { limited: false, retryAfterSeconds: 0 };
}

// Only accepted applications count, so a typo in one field never locks someone out.
function recordSubmission(ip: string): void {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    if (rateLimitStore.size > 1000) {
      for (const [key, value] of rateLimitStore) {
        if (now > value.resetTime) {
          rateLimitStore.delete(key);
        }
      }
    }
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return;
  }

  record.count += 1;
}

function normalizeLinkedInUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function isLinkedInUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return false;
    }
    // Accepts linkedin.com and country subdomains such as in.linkedin.com or uk.linkedin.com.
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    return host === 'linkedin.com' || host.endsWith('.linkedin.com');
  } catch {
    return false;
  }
}

function validateApplication(data: Record<string, unknown>): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const requiredFields = [
    'role', 'name', 'age', 'gradeOrYear', 'email',
    'whatsapp', 'linkedin', 'whyFounder', 'figuredOut', 'commitment'
  ];

  for (const field of requiredFields) {
    const value = data[field];
    if (!value || (typeof value === 'string' && !value.trim())) {
      errors[field] = 'Required';
    }
  }

  // Email validation
  const email = data.email as string;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email format';
  }

  // Age validation
  const age = data.age as string;
  if (age) {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 13 || ageNum > 100) {
      errors.age = 'Invalid age';
    }
  }

  // LinkedIn URL validation
  const linkedin = data.linkedin as string;
  if (linkedin && !isLinkedInUrl(linkedin)) {
    errors.linkedin = 'Enter a linkedin.com profile URL';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

function getISTTimestamp(): string {
  const now = new Date();
  // Convert to IST (UTC+5:30)
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istTime = new Date(now.getTime() + istOffset);
  return istTime.toISOString().replace('T', ' ').slice(0, 19);
}

async function sendToSlack(data: Record<string, unknown>): Promise<void> {
  const webhookUrl = process.env.APPLY_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('APPLY_WEBHOOK_URL not configured, skipping Slack notification');
    return;
  }

  const role = data.role as string;
  const name = data.name as string;
  const age = data.age as string;
  const gradeOrYear = data.gradeOrYear as string;
  const email = data.email as string;
  const whatsapp = data.whatsapp as string;
  const linkedin = data.linkedin as string;
  const xHandle = (data.xHandle as string) || '—';
  const commitment = data.commitment as string;
  const whyFounder = data.whyFounder as string;
  const figuredOut = data.figuredOut as string;
  const timestamp = getISTTimestamp();

  const slackMessage = `*New Application Received*
*Role:* ${role}
*Name:* ${name}
*Age:* ${age}
*Class/Year:* ${gradeOrYear}
*Email:* ${email}
*WhatsApp:* ${whatsapp}
*LinkedIn:* ${linkedin}
*X/GitHub:* ${xHandle}
*Commitment:* ${commitment}
*Why/Pitch:* ${whyFounder}
*Proof/Figured Out:* ${figuredOut}
*Time (IST):* ${timestamp}`;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: slackMessage }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Slack webhook failed: ${response.status} ${errorText}`);
  }
}

const NOTION_VERSION = '2022-06-28';

type NotionSchemaEntry = { name: string; type: string };

function notionText(value: string): { type: 'text'; text: { content: string } }[] {
  // Notion caps a single rich text item at 2000 characters.
  const chunks = value.match(/[\s\S]{1,1900}/g) ?? [''];
  return chunks.map((content) => ({ type: 'text', text: { content } }));
}

function notionProperty(type: string, value: string): Record<string, unknown> | undefined {
  switch (type) {
    case 'title':
      return { title: notionText(value) };
    case 'rich_text':
      return { rich_text: notionText(value) };
    case 'url':
      return isLinkedInUrl(value) || /^https?:\/\//i.test(value) ? { url: value } : undefined;
    case 'email':
      return value.includes('@') ? { email: value } : undefined;
    case 'phone_number':
      return { phone_number: value };
    case 'number': {
      const number = Number(value);
      return Number.isFinite(number) ? { number } : undefined;
    }
    case 'select':
      return { select: { name: value } };
    case 'multi_select':
      return { multi_select: [{ name: value }] };
    case 'checkbox':
      return { checkbox: /^(yes|true|1)$/i.test(value) };
    default:
      return undefined;
  }
}

async function fetchNotionSchema(token: string, databaseId: string): Promise<Map<string, NotionSchemaEntry>> {
  const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Notion-Version': NOTION_VERSION,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Notion database read failed: ${response.status} ${errorText}`);
  }

  const payload = (await response.json()) as { properties?: Record<string, { type: string }> };
  const schema = new Map<string, NotionSchemaEntry>();
  for (const [name, property] of Object.entries(payload.properties ?? {})) {
    schema.set(name.toLowerCase().replace(/[^a-z0-9]/g, ''), { name, type: property.type });
  }
  return schema;
}

async function sendToNotion(data: Record<string, unknown>): Promise<void> {
  const notionToken = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!notionToken || !databaseId) {
    console.warn('NOTION_TOKEN or NOTION_DATABASE_ID not configured, skipping Notion sync');
    return;
  }

  const fields = [
    { keys: ['name'], label: 'Name', value: data.name as string },
    { keys: ['role'], label: 'Role', value: data.role as string },
    { keys: ['status'], label: 'Status', value: 'New' },
    { keys: ['age'], label: 'Age', value: data.age as string },
    { keys: ['classyear', 'class', 'gradeyear', 'year'], label: 'Class/Year', value: data.gradeOrYear as string },
    { keys: ['whatsapp', 'whatsappnumber', 'phone', 'phonenumber'], label: 'WhatsApp', value: data.whatsapp as string },
    { keys: ['linkedin', 'linkedinurl', 'linkedinprofile'], label: 'LinkedIn', value: data.linkedin as string },
    { keys: ['xhandle', 'xgithub', 'github', 'githuburl', 'twitter'], label: 'X/GitHub', value: (data.xHandle as string) || '' },
    { keys: ['commitment'], label: 'Commitment', value: data.commitment as string },
    { keys: ['whyfounder', 'whypitch', 'why', 'pitch'], label: 'Why/Pitch', value: data.whyFounder as string },
    { keys: ['figuredoutfast', 'prooffiguredout', 'figuredout', 'proof'], label: 'Figured Out Fast', value: data.figuredOut as string },
    { keys: ['email', 'emailaddress'], label: 'Email', value: data.email as string },
  ];

  const schema = await fetchNotionSchema(notionToken, databaseId);
  const properties: Record<string, unknown> = {};
  const unmapped: { label: string; value: string }[] = [];

  // Map each answer onto the database's real property names and types, so renaming
  // or retyping a column in Notion never silently drops an application.
  for (const field of fields) {
    const entry = field.keys.map((key) => schema.get(key)).find(Boolean);
    const value = (field.value ?? '').trim();

    if (!entry) {
      if (value) {
        unmapped.push({ label: field.label, value });
      }
      continue;
    }

    const property = value ? notionProperty(entry.type, value) : undefined;
    if (property) {
      properties[entry.name] = property;
    } else if (value) {
      unmapped.push({ label: field.label, value });
    }
  }

  // Anything the database has no column for still lands on the page itself.
  const children = unmapped.map((field) => ({
    object: 'block',
    type: 'paragraph',
    paragraph: { rich_text: notionText(`${field.label}: ${field.value}`) },
  }));

  const response = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${notionToken}`,
      'Content-Type': 'application/json',
      'Notion-Version': NOTION_VERSION,
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties,
      ...(children.length ? { children } : {}),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Notion API failed: ${response.status} ${errorText}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse JSON body
    const data = await request.json();

    // Honeypot check - silently accept if website is filled
    if (data.website && typeof data.website === 'string' && data.website.trim() !== '') {
      return NextResponse.json({ ok: true });
    }

    // Accept profile URLs pasted without a protocol, and country subdomains.
    if (typeof data.linkedin === 'string') {
      data.linkedin = normalizeLinkedInUrl(data.linkedin);
    }

    // Validate required fields
    const validation = validateApplication(data);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, error: 'Please check the highlighted fields.', details: validation.errors },
        { status: 400 }
      );
    }

    // Rate limiting only counts applications that were actually accepted.
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(clientIp);
    if (rate.limited) {
      const minutes = Math.max(1, Math.ceil(rate.retryAfterSeconds / 60));
      return NextResponse.json(
        {
          ok: false,
          error: `Too many applications from this network. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
      );
    }

    // Run both integrations in parallel
    const integrations = [
      { name: 'Slack', configured: Boolean(process.env.APPLY_WEBHOOK_URL), run: () => sendToSlack(data) },
      {
        name: 'Notion',
        configured: Boolean(process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID),
        run: () => sendToNotion(data),
      },
    ].filter((integration) => integration.configured);

    const results = await Promise.allSettled(integrations.map((integration) => integration.run()));

    // Log any errors
    const failures: string[] = [];
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        failures.push(integrations[index].name);
        console.error(`${integrations[index].name} integration error:`, result.reason);
      }
    });

    // Never tell someone we received an application that no system stored.
    if (integrations.length > 0 && failures.length === integrations.length) {
      console.error('Application not stored anywhere:', {
        role: data.role,
        name: data.name,
        email: data.email,
        failures,
      });
      return NextResponse.json(
        {
          ok: false,
          error: 'We could not save your application. Please try again in a minute, or email careers@theoff9.xyz.',
        },
        { status: 502 }
      );
    }

    recordSubmission(clientIp);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}