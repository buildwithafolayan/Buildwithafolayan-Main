import { processContactSubmission } from './server/contactHandler';

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_NOTIFICATION_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Handle Contact API Form Ingestion
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const payload = await request.json();
        const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';

        const result = await processContactSubmission(payload, clientIp, {
          supabaseUrl: env.SUPABASE_URL || 'https://akzoxzgukfwphdyeqgfp.supabase.co',
          supabaseServiceKey: env.SUPABASE_SERVICE_ROLE_KEY || 'sb_secret_Zxt_6yQ0YkWUcXYkEohrSA_Yyqq6mgE',
          brevoApiKey: env.BREVO_API_KEY || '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',
          resendApiKey: env.RESEND_API_KEY,
          notificationEmail: env.CONTACT_NOTIFICATION_EMAIL || 'admin@buildwithafolayan.com',
          fromEmail: env.CONTACT_FROM_EMAIL || 'admin@buildwithafolayan.com',
          turnstileSecretKey: env.TURNSTILE_SECRET_KEY
        });

        return new Response(JSON.stringify(result), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          },
          status: result.success ? 200 : 400
        });
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : 'Server error processing contact lead';
        return new Response(JSON.stringify({ success: false, message: errorMsg }), {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        });
      }
    }

    // CORS pre-flight
    if (url.pathname === '/api/contact' && request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    }

    // Fall back to Cloudflare Static Assets SPA
    return env.ASSETS.fetch(request);
  }
};
