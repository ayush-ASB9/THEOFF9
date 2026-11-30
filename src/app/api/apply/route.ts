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

function validateApplication(data: Record<string, unknown>): { valid: boolean; errors: string[] } {
  const requiredFields = [
    'name',
    'email',
    'age',
    'gradeOrYear',
    'whatsapp',
    'linkedin',
    'whyFounder',
    'figuredOut',
    'commitment',
  ];
  
  const errors: string[] = [];
  
  for (const field of requiredFields) {
    const value = data[field];
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      errors.push(`${field} is required`);
    }
  }
  
  // Validate email format and length
  if (data.email && typeof data.email === 'string') {
    const email = data.email.trim();
    if (email.length > 200) {
      errors.push('email must be 200 characters or less');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push('email must be a valid email address');
    }
  }
  
  // Validate age is a number
  if (data.age && isNaN(Number(data.age))) {
    errors.push('age must be a number');
  }
  
  // Validate whatsapp format (basic check)
  if (data.whatsapp && typeof data.whatsapp === 'string') {
    const cleaned = data.whatsapp.replace(/\D/g, '');
    if (cleaned.length < 10) {
      errors.push('whatsapp must be a valid phone number');
    }
  }
  
  // Validate linkedin format
  if (data.linkedin && typeof data.linkedin === 'string') {
    if (!data.linkedin.includes('linkedin.com') && !data.linkedin.startsWith('http')) {
      errors.push('linkedin must be a valid LinkedIn URL or username');
    }
  }
  
  return { valid: errors.length === 0, errors };
}

function formatSlackMessage(data: Record<string, unknown>): string {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
  const istTime = new Date(now.getTime() + istOffset).toISOString().replace('T', ' ').substring(0, 19);
  
  const roleLabels: Record<string, string> = {
    'founders-office': "Founder's Office Intern",
    'gtm-fellowship': 'GTM Fellow',
    'founding-engineer': 'Founding Engineer',
  };
  
  const roleLabel = roleLabels[data.role as string] || data.role;
  
  return `*New Application Received*\n\n` +
    `*Role:* ${roleLabel}\n` +
    `*Name:* ${data.name}\n` +
    `*Email:* ${data.email}\n` +
    `*Age:* ${data.age}\n` +
    `*Class/Year:* ${data.gradeOrYear}\n` +
    `*WhatsApp:* ${data.whatsapp}\n` +
    `*LinkedIn:* ${data.linkedin}\n` +
    `*X/GitHub:* ${data.xHandle || '-'}\n` +
    `*Commitment:* ${data.commitment}\n` +
    `*Why/Pitch:* ${data.whyFounder}\n` +
    `*Proof/Figured Out:* ${data.figuredOut}\n` +
    `*Timestamp (IST):* ${istTime}`;
}

async function sendToSlack(data: Record<string, unknown>): Promise<void> {
  const webhookUrl = process.env.APPLY_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('APPLY_WEBHOOK_URL not configured');
    return;
  }
  
  const slackMessage = formatSlackMessage(data);
  
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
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
    console.error('NOTION_TOKEN or NOTION_DATABASE_ID not configured');
    return;
  }
  
  const linkedinUrl = typeof data.linkedin === 'string' && data.linkedin.startsWith('http')
    ? data.linkedin
    : `https://${data.linkedin}`;
  
  const properties: Record<string, unknown> = {
    Name: {
      title: [
        {
          text: {
            content: String(data.name),
          },
        },
      ],
    },
    Role: {
      select: {
        name: String(data.role),
      },
    },
    Status: {
      select: {
        name: 'New',
      },
    },
    Age: {
      number: Number(data.age) || 0,
    },
    'Class/Year': {
      rich_text: [
        {
          text: {
            content: String(data.gradeOrYear),
          },
        },
      ],
    },
    WhatsApp: {
      rich_text: [
        {
          text: {
            content: String(data.whatsapp),
          },
        },
      ],
    },
    LinkedIn: {
      url: linkedinUrl,
    },
    'X Handle': {
      rich_text: [
        {
          text: {
            content: String(data.xHandle || '-'),
          },
        },
      ],
    },
    Commitment: {
      select: {
        name: String(data.commitment),
      },
    },
    'Why Founder': {
      rich_text: [
        {
          text: {
            content: String(data.whyFounder),
          },
        },
      ],
    },
    'Figured Out Fast': {
      rich_text: [
        {
          text: {
            content: String(data.figuredOut),
          },
        },
      ],
    },
    Email: {
      email: String(data.email),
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