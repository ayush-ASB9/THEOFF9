module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/apply/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// In-memory rate limit store (in production, use Redis or similar)
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_REQUESTS = 5;
function getClientIp(request) {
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
function isRateLimited(ip) {
    const now = Date.now();
    const record = rateLimitStore.get(ip);
    if (!record || now > record.resetTime) {
        rateLimitStore.set(ip, {
            count: 1,
            resetTime: now + RATE_LIMIT_WINDOW_MS
        });
        return false;
    }
    if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
        return true;
    }
    record.count += 1;
    return false;
}
function validateApplication(data) {
    const requiredFields = [
        'name',
        'age',
        'gradeOrYear',
        'whatsapp',
        'linkedin',
        'whyFounder',
        'figuredOut',
        'commitment'
    ];
    const errors = [];
    for (const field of requiredFields){
        const value = data[field];
        if (!value || typeof value === 'string' && value.trim() === '') {
            errors.push(`${field} is required`);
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
    return {
        valid: errors.length === 0,
        errors
    };
}
function formatSlackMessage(data) {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
    const istTime = new Date(now.getTime() + istOffset).toISOString().replace('T', ' ').substring(0, 19);
    const roleLabels = {
        'founders-office': "Founder's Office Intern",
        'gtm-fellowship': 'GTM Fellow',
        'founding-engineer': 'Founding Engineer'
    };
    const roleLabel = roleLabels[data.role] || data.role;
    return `*New Application Received*\n\n` + `*Role:* ${roleLabel}\n` + `*Name:* ${data.name}\n` + `*Age:* ${data.age}\n` + `*Class/Year:* ${data.gradeOrYear}\n` + `*WhatsApp:* ${data.whatsapp}\n` + `*LinkedIn:* ${data.linkedin}\n` + `*X/GitHub:* ${data.xHandle || '-'}\n` + `*Commitment:* ${data.commitment}\n` + `*Why/Pitch:* ${data.whyFounder}\n` + `*Proof/Figured Out:* ${data.figuredOut}\n` + `*Timestamp (IST):* ${istTime}`;
}
async function sendToSlack(data) {
    const webhookUrl = process.env.APPLY_WEBHOOK_URL;
    if (!webhookUrl) {
        console.error('APPLY_WEBHOOK_URL not configured');
        return;
    }
    const slackMessage = formatSlackMessage(data);
    const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            text: slackMessage
        })
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Slack webhook failed: ${response.status} ${errorText}`);
    }
}
async function sendToNotion(data) {
    const notionToken = process.env.NOTION_TOKEN;
    const databaseId = process.env.NOTION_DATABASE_ID;
    if (!notionToken || !databaseId) {
        console.error('NOTION_TOKEN or NOTION_DATABASE_ID not configured');
        return;
    }
    const linkedinUrl = typeof data.linkedin === 'string' && data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`;
    const properties = {
        Name: {
            title: [
                {
                    text: {
                        content: String(data.name)
                    }
                }
            ]
        },
        Role: {
            select: {
                name: String(data.role)
            }
        },
        Status: {
            select: {
                name: 'New'
            }
        },
        Age: {
            number: Number(data.age) || 0
        },
        'Class/Year': {
            rich_text: [
                {
                    text: {
                        content: String(data.gradeOrYear)
                    }
                }
            ]
        },
        WhatsApp: {
            rich_text: [
                {
                    text: {
                        content: String(data.whatsapp)
                    }
                }
            ]
        },
        LinkedIn: {
            url: linkedinUrl
        },
        'X Handle': {
            rich_text: [
                {
                    text: {
                        content: String(data.xHandle || '-')
                    }
                }
            ]
        },
        Commitment: {
            select: {
                name: String(data.commitment)
            }
        },
        'Why Founder': {
            rich_text: [
                {
                    text: {
                        content: String(data.whyFounder)
                    }
                }
            ]
        },
        'Figured Out Fast': {
            rich_text: [
                {
                    text: {
                        content: String(data.figuredOut)
                    }
                }
            ]
        }
    };
    const response = await fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${notionToken}`,
            'Content-Type': 'application/json',
            'Notion-Version': '2022-06-28'
        },
        body: JSON.stringify({
            parent: {
                database_id: databaseId
            },
            properties
        })
    });
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Notion API failed: ${response.status} ${errorText}`);
    }
}
async function POST(request) {
    try {
        // Rate limiting
        const clientIp = getClientIp(request);
        if (isRateLimited(clientIp)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: false,
                error: 'Rate limit exceeded. Try again later.'
            }, {
                status: 429
            });
        }
        // Parse JSON body
        const data = await request.json();
        // Honeypot check - silently accept if website is filled
        if (data.website && typeof data.website === 'string' && data.website.trim() !== '') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: true
            });
        }
        // Validate required fields
        const validation = validateApplication(data);
        if (!validation.valid) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                ok: false,
                error: 'Validation failed',
                details: validation.errors
            }, {
                status: 400
            });
        }
        // Run both integrations in parallel
        const results = await Promise.allSettled([
            sendToSlack(data),
            sendToNotion(data)
        ]);
        // Log any errors
        results.forEach((result, index)=>{
            if (result.status === 'rejected') {
                const service = index === 0 ? 'Slack' : 'Notion';
                console.error(`${service} integration error:`, result.reason);
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: true
        });
    } catch (error) {
        console.error('Application submission error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            error: 'Internal server error'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__08gtcr6-kp7mi._.js.map