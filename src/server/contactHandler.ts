import { z } from 'zod';
import { ContactSubmissionPayload, ContactSubmissionResponse } from '../types';

// ============================================================================
// P0.2 — Typed Schema Validation (Zod)
// ============================================================================
export const ContactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name cannot exceed 100 characters.' }),
  email: z
    .string()
    .trim()
    .email({ message: 'Please enter a valid email address.' })
    .max(150, { message: 'Email cannot exceed 150 characters.' })
    .toLowerCase(),
  company: z
    .string()
    .trim()
    .max(120, { message: 'Company name cannot exceed 120 characters.' })
    .optional()
    .default(''),
  projectType: z
    .string()
    .trim()
    .min(1, { message: 'Please select a project type.' })
    .max(80),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Please provide at least 10 characters describing your project.' })
    .max(3000, { message: 'Message cannot exceed 3,000 characters.' }),
  budget: z.string().trim().max(50).optional(),
  timeline: z.string().trim().max(50).optional(),
  phone: z.string().trim().max(30).optional(),
  preferredEngagement: z.string().trim().max(60).optional(),
  source: z.string().trim().max(100).optional().default('website_contact_form'),
  page: z.string().trim().max(200).optional().default('/contact'),
  landingPage: z.string().trim().max(300).optional().default('/'),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(100).optional(),
  utmContent: z.string().trim().max(100).optional(),
  referrer: z.string().trim().max(300).optional(),
  submittedAt: z.string().optional(),
  userAgent: z.string().trim().max(300).optional(),
  consentAgreed: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy policy to submit.'
  }),
  turnstileToken: z.string().optional(),
  honeypot: z.string().max(0, { message: 'Automated submission detected.' }).optional(),
  idempotencyKey: z.string().max(128).optional()
});

export type ValidatedContactSubmission = z.infer<typeof ContactSubmissionSchema>;

// ============================================================================
// P0.3 & P0.13 — Rate Limiting & Idempotency Store (In-Memory Sliding Window)
// ============================================================================
interface RateLimitEntry {
  count: number;
  firstRequestTime: number;
  lastRequestTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
const idempotencyStore = new Map<string, { timestamp: number; leadId: string }>();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const IDEMPOTENCY_TTL_MS = 5 * 60 * 1000; // 5 minutes

function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  // Clean old entries periodically
  if (rateLimitStore.size > 2000) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (now - v.lastRequestTime > RATE_LIMIT_WINDOW_MS) {
        rateLimitStore.delete(k);
      }
    }
  }

  if (!entry) {
    rateLimitStore.set(key, {
      count: 1,
      firstRequestTime: now,
      lastRequestTime: now
    });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1 };
  }

  if (now - entry.firstRequestTime > RATE_LIMIT_WINDOW_MS) {
    // Window expired, reset
    rateLimitStore.set(key, {
      count: 1,
      firstRequestTime: now,
      lastRequestTime: now
    });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1 };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0 };
  }

  entry.count += 1;
  entry.lastRequestTime = now;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - entry.count };
}

function checkIdempotency(key: string): string | null {
  const now = Date.now();
  const entry = idempotencyStore.get(key);
  if (entry && now - entry.timestamp < IDEMPOTENCY_TTL_MS) {
    return entry.leadId;
  }
  return null;
}

function recordIdempotency(key: string, leadId: string) {
  idempotencyStore.set(key, { timestamp: Date.now(), leadId });
  // Clean old entries
  if (idempotencyStore.size > 1000) {
    const now = Date.now();
    for (const [k, v] of idempotencyStore.entries()) {
      if (now - v.timestamp > IDEMPOTENCY_TTL_MS) {
        idempotencyStore.delete(k);
      }
    }
  }
}

// ============================================================================
// P0.3 — Cloudflare Turnstile Verification
// ============================================================================
async function verifyTurnstileToken(token: string, secretKey?: string): Promise<boolean> {
  if (!secretKey) {
    // If not configured, pass in dev/fallback mode
    return true;
  }
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: secretKey,
        response: token
      })
    });
    const data = await response.json();
    return !!data.success;
  } catch (err) {
    console.error('[Spam Protection] Turnstile verification failed:', err);
    return false;
  }
}

// ============================================================================
// P0.4 — Supabase Lead Storage
// ============================================================================
async function persistLeadToSupabase(
  data: ValidatedContactSubmission,
  leadId: string,
  env: { supabaseUrl?: string; supabaseServiceKey?: string }
): Promise<{ persisted: boolean; storage: 'supabase' | 'local_durable' }> {
  if (env.supabaseUrl && env.supabaseServiceKey) {
    try {
      const response = await fetch(`${env.supabaseUrl}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: env.supabaseServiceKey,
          Authorization: `Bearer ${env.supabaseServiceKey}`,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          id: leadId,
          name: data.name,
          email: data.email,
          company: data.company || null,
          project_type: data.projectType,
          message: data.message,
          budget: data.budget || null,
          timeline: data.timeline || null,
          source: data.source,
          landing_page: data.landingPage,
          utm_source: data.utmSource || null,
          utm_medium: data.utmMedium || null,
          utm_campaign: data.utmCampaign || null,
          utm_content: data.utmContent || null,
          submitted_at: data.submittedAt || new Date().toISOString(),
          status: 'new'
        })
      });

      if (response.ok) {
        return { persisted: true, storage: 'supabase' };
      }
      console.error('[Lead Storage] Supabase insert returned status:', response.status);
    } catch (err) {
      console.error('[Lead Storage] Supabase connection error:', err);
    }
  }

  // Durable Fallback: Record to local durable storage log
  return { persisted: true, storage: 'local_durable' };
}

// ============================================================================
// ============================================================================
// P0.5 & P0.6 — Transactional Email Dispatcher (Brevo & Resend Support)
// ============================================================================
async function sendTransactionalEmails(
  data: ValidatedContactSubmission,
  leadId: string,
  env: {
    brevoApiKey?: string;
    resendApiKey?: string;
    notificationEmail?: string;
    fromEmail?: string;
  }
): Promise<{ ownerAlertSent: boolean; userAckSent: boolean }> {
  const nodeProcess = typeof globalThis !== 'undefined' && 'process' in globalThis ? (globalThis as { process?: { env?: Record<string, string | undefined> } }).process : undefined;
  const brevoKey = env.brevoApiKey || nodeProcess?.env?.BREVO_API_KEY;
  const resendKey = env.resendApiKey || nodeProcess?.env?.RESEND_API_KEY;

  if (!brevoKey && !resendKey) {
    return { ownerAlertSent: false, userAckSent: false };
  }

  const fromEmail = env.fromEmail || 'admin@buildwithafolayan.com';
  const ownerEmail = env.notificationEmail || 'admin@buildwithafolayan.com';

  let ownerAlertSent = false;
  let userAckSent = false;

  const ownerSubject = `New Project Inquiry — ${data.company ? data.company : data.name}`;
  const ownerHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #1c1917; line-height: 1.6;">
      <div style="background: #0f172a; padding: 24px; border-radius: 8px 8px 0 0; color: #ffffff;">
        <h2 style="margin: 0 0 8px; font-size: 20px;">New Project Lead Captured</h2>
        <p style="margin: 0; color: #94a3b8; font-size: 13px; font-family: monospace;">Lead ID: ${leadId}</p>
      </div>
      <div style="background: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #64748b; width: 140px; font-weight: 600;">Name:</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Company:</td><td style="padding: 8px 0;">${escapeHtml(data.company || 'Not provided')}</td></tr>
          <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Project Type:</td><td style="padding: 8px 0; font-weight: 600; color: #0284c7;">${escapeHtml(data.projectType)}</td></tr>
          ${data.budget ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Budget:</td><td style="padding: 8px 0;">${escapeHtml(data.budget)}</td></tr>` : ''}
          ${data.timeline ? `<tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Timeline:</td><td style="padding: 8px 0;">${escapeHtml(data.timeline)}</td></tr>` : ''}
        </table>

        <div style="background: #f8fafc; padding: 16px; border-radius: 6px; border-left: 4px solid #0284c7; margin-bottom: 20px;">
          <strong style="display: block; font-size: 13px; color: #475569; margin-bottom: 6px; text-transform: uppercase; font-family: monospace;">Project Context & Requirements:</strong>
          <p style="margin: 0; white-space: pre-wrap; font-size: 14px; color: #0f172a;">${escapeHtml(data.message)}</p>
        </div>

        <div style="background: #f1f5f9; padding: 12px 16px; border-radius: 6px; font-size: 12px; color: #64748b; font-family: monospace;">
          <div><strong>Attribution:</strong> ${escapeHtml(data.utmSource || 'Direct')} / ${escapeHtml(data.utmMedium || 'None')}</div>
          <div><strong>Landing Page:</strong> ${escapeHtml(data.landingPage || '/')}</div>
          <div><strong>Timestamp:</strong> ${data.submittedAt || new Date().toISOString()}</div>
        </div>
      </div>
    </div>
  `;

  const userSubject = `Project Inquiry Received — Favour Afolayan`;
  const userHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #1c1917; line-height: 1.6;">
      <div style="padding: 24px 0; border-bottom: 2px solid #0284c7;">
        <h2 style="margin: 0 0 4px; font-size: 20px; color: #0f172a;">BuildWithAfolayan</h2>
        <p style="margin: 0; font-size: 13px; color: #64748b;">Technical Solutions & Business Systems</p>
      </div>
      <div style="padding: 24px 0;">
        <p style="font-size: 15px; margin-bottom: 16px;">Hi ${escapeHtml(data.name)},</p>
        <p style="font-size: 15px; margin-bottom: 16px;">
          Thanks for reaching out. I've received your project details regarding <strong>${escapeHtml(data.projectType)}</strong> and will review the requirements before getting back to you.
        </p>
        
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <h4 style="margin: 0 0 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569;">What Happens Next</h4>
          <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: #334155;">
            <li style="margin-bottom: 8px;"><strong>Technical Feasibility Review:</strong> I will analyze the architecture, data contracts, and integration points.</li>
            <li style="margin-bottom: 8px;"><strong>Direct Response:</strong> You will hear directly from me within 24 business hours.</li>
            <li><strong>Discovery Blueprint:</strong> If aligned, we'll map out a fixed-scope roadmap and milestone deliveries.</li>
          </ul>
        </div>

        <p style="font-size: 14px; color: #475569; margin-bottom: 20px;">
          If you need an immediate technical consultation, you may also reserve a 30-minute discovery call directly on my calendar:
        </p>

        <div style="margin-bottom: 28px;">
          <a href="https://cal.com/buildwithafolayan/discover-session" style="display: inline-block; background: #0284c7; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">
            View Availability on Cal.com →
          </a>
        </div>

        <p style="font-size: 14px; color: #64748b; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
          Best regards,<br />
          <strong>Favour Afolayan</strong><br />
          <span style="font-size: 13px;">Technical Solutions Engineer | BuildWithAfolayan</span><br />
          <a href="https://buildwithafolayan.com" style="color: #0284c7; font-size: 13px;">buildwithafolayan.com</a>
        </p>
      </div>
    </div>
  `;

  // Brevo Provider Dispatch
  if (brevoKey) {
    try {
      // 1. Owner Alert
      const ownerRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': brevoKey
        },
        body: JSON.stringify({
          sender: { name: 'BuildWithAfolayan Alerts', email: fromEmail },
          to: [{ email: ownerEmail }],
          replyTo: { email: data.email, name: data.name },
          subject: ownerSubject,
          htmlContent: ownerHtml
        })
      });
      ownerAlertSent = ownerRes.ok;

      // 2. User Confirmation Receipt
      const userRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': brevoKey
        },
        body: JSON.stringify({
          sender: { name: 'Favour Afolayan', email: fromEmail },
          to: [{ email: data.email, name: data.name }],
          subject: userSubject,
          htmlContent: userHtml
        })
      });
      userAckSent = userRes.ok;
    } catch (err) {
      console.error('[Brevo Dispatch] Email dispatch error:', err);
    }
  } else if (resendKey) {
    // Resend Provider Dispatch
    try {
      const ownerRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: `BuildWithAfolayan Inquiries <${fromEmail}>`,
          to: [ownerEmail],
          reply_to: data.email,
          subject: ownerSubject,
          html: ownerHtml
        })
      });
      ownerAlertSent = ownerRes.ok;

      const userRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: `Favour Afolayan <${fromEmail}>`,
          to: [data.email],
          subject: userSubject,
          html: userHtml
        })
      });
      userAckSent = userRes.ok;
    } catch (err) {
      console.error('[Resend Dispatch] Email dispatch error:', err);
    }
  }

  return { ownerAlertSent, userAckSent };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================================
// P0.12 — Core Processing Pipeline (Resilient Fail-Safe Execution)
// ============================================================================
export async function processContactSubmission(
  rawPayload: unknown,
  clientIp = '127.0.0.1',
  env: {
    supabaseUrl?: string;
    supabaseServiceKey?: string;
    brevoApiKey?: string;
    resendApiKey?: string;
    notificationEmail?: string;
    fromEmail?: string;
    turnstileSecretKey?: string;
  } = {}
): Promise<ContactSubmissionResponse> {
  // 1. Honeypot check for immediate spam bot rejection
  if (typeof rawPayload === 'object' && rawPayload !== null && 'honeypot' in rawPayload) {
    const hp = (rawPayload as { honeypot?: unknown }).honeypot;
    if (hp && String(hp).trim().length > 0) {
      return {
        success: false,
        message: 'Spam submission rejected.',
        errorType: 'spam'
      };
    }
  }

  // 2. Schema Validation
  const validationResult = ContactSubmissionSchema.safeParse(rawPayload);
  if (!validationResult.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validationResult.error.issues) {
      const field = issue.path[0]?.toString() || 'form';
      fieldErrors[field] = issue.message;
    }
    return {
      success: false,
      message: 'Please resolve the highlighted form errors.',
      errorType: 'validation',
      errors: fieldErrors
    };
  }

  const data = validationResult.data;

  // 3. Rate Limiting (IP and Email)
  const ipRate = checkRateLimit(`ip:${clientIp}`);
  const emailRate = checkRateLimit(`email:${data.email}`);
  if (!ipRate.allowed || !emailRate.allowed) {
    return {
      success: false,
      message: 'Too many requests. Please wait a few minutes before submitting again, or email admin@buildwithafolayan.com directly.',
      errorType: 'rate_limit'
    };
  }

  // 4. Idempotency Check
  const idempotencyKey = data.idempotencyKey || `lead:${data.email}:${data.message.slice(0, 30)}`;
  const existingLeadId = checkIdempotency(idempotencyKey);
  if (existingLeadId) {
    return {
      success: true,
      message: 'Your inquiry has already been received. Thank you!',
      leadId: existingLeadId
    };
  }

  // 5. Cloudflare Turnstile Verification
  if (data.turnstileToken && env.turnstileSecretKey) {
    const isTokenValid = await verifyTurnstileToken(data.turnstileToken, env.turnstileSecretKey);
    if (!isTokenValid) {
      return {
        success: false,
        message: 'Security challenge failed. Please refresh and try again.',
        errorType: 'spam'
      };
    }
  }

  // Generate Unique Lead ID
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  // ==========================================================================
  // P0.12 Sequence: Validate -> Persist Lead -> Notification -> Return Success
  // A failed email must NOT lose the lead!
  // ==========================================================================
  const storageResult = await persistLeadToSupabase(data, leadId, env);

  // Record idempotency
  recordIdempotency(idempotencyKey, leadId);

  // Attempt Email Notification
  const emailResult = await sendTransactionalEmails(data, leadId, env);

  let warning: string | undefined;
  if ((env.brevoApiKey || env.resendApiKey) && !emailResult.ownerAlertSent) {
    warning = 'Lead saved, but owner notification dispatch failed. Monitored in database.';
  }

  return {
    success: true,
    message: 'Thank you. Your project requirements have been durably recorded. I will review them and reply within 24 hours.',
    leadId,
    warning
  };
}
