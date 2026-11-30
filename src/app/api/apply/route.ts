import { NextRequest, NextResponse } from 'next/server';

// In-memory rate limit store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_REQUESTS = 5;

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

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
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
  if (linkedin && !/^https?:\/\/(www\.)?linkedin\.com\//.test(linkedin)) {
    errors.linkedin = 'Must be a valid LinkedIn URL';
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

async function sendToNotion(data: Record<string, unknown>): Promise<void> {
  const notionToken = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!notionToken || !databaseId) {
    console.warn('NOTION_TOKEN or NOTION_DATABASE_ID not configured, skipping Notion sync');
    return;
  }

  const role = data.role as string;
  const name = data.name as string;
  const age = data.age as string;
  const gradeOrYear = data.gradeOrYear as string;
  const email = data.email as string;
  const whatsapp = data.whatsapp as string;
  const linkedin = data.linkedin as string;
  const xHandle = (data.xHandle as string) || '';
  const commitment = data.commitment as string;
  const whyFounder = data.whyFounder as string;
  const figuredOut = data.figuredOut as string;

  const properties: Record<string, unknown> = {
    Name: {
      title: [{ text: { content: name } }],
    },
    Role: {
      select: { name: role },
    },
    Status: {
      select: { name: 'New' },
    },
    Age: {
      number: parseInt(age, 10),
    },
    'Class/Year': {
      rich_text: [{ text: { content: gradeOrYear } }],
    },
    WhatsApp: {
      rich_text: [{ text: { content: whatsapp } }],
    },
    LinkedIn: {
      rich_text: [{ text: { content: linkedin } }],
    },
    'X Handle': {
      rich_text: [{ text: { content: xHandle } }],
    },
    Commitment: {
      rich_text: [{ text: { content: commitment } }],
    },
    'Why Founder': {
      rich_text: [{ text: { content: whyFounder } }],
    },
    'Figured Out Fast': {
      rich_text: [{ text: { content: figuredOut } }],
    },
    Email: {
      email: email,
    },
  };

  const response = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${notionToken}`,
      'Content-Type': 'application/json',
      'Notion-Version': '2022-06-28',
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Notion API failed: ${response.status} ${errorText}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { ok: false, error: 'Rate limit exceeded. Try again later.' },
        { status: 429 }
      );
    }

    // Parse JSON body
    const data = await request.json();

    // Honeypot check - silently accept if website is filled
    if (data.website && typeof data.website === 'string' && data.website.trim() !== '') {
      return NextResponse.json({ ok: true });
    }

    // Validate required fields
    const validation = validateApplication(data);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, error: 'Validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    // Run both integrations in parallel
    const results = await Promise.allSettled([
      sendToSlack(data),
      sendToNotion(data),
    ]);

    // Log any errors
    results.forEach((result, index) => {
      if (result.status === 'rejected') {
        const service = index === 0 ? 'Slack' : 'Notion';
        console.error(`${service} integration error:`, result.reason);
      }
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json(
      { ok: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}