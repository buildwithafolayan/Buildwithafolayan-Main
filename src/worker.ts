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

    // Canonical redirect: redirect www to apex domain
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.replace(/^www\./, '');
      return Response.redirect(url.toString(), 301);
    }

    // Handle Contact API Form Ingestion
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const payload = await request.json();
        const clientIp = request.headers.get('cf-connecting-ip') || '127.0.0.1';

        const result = await processContactSubmission(payload, clientIp, {
          supabaseUrl: env.SUPABASE_URL,
          supabaseServiceKey: env.SUPABASE_SERVICE_ROLE_KEY,
          brevoApiKey: env.BREVO_API_KEY,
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

    // Fall back to Cloudflare Static Assets SPA with defensive error recovery
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      try {
        const response = await env.ASSETS.fetch(request);
        if (response.status === 404 && !url.pathname.startsWith('/api/')) {
          // If asset is not found directly and is not an API request, fallback to SPA index.html
          const spaUrl = new URL('/index.html', request.url);
          return await env.ASSETS.fetch(new Request(spaUrl.toString(), {
            method: 'GET',
            headers: request.headers
          }));
        }
        return response;
      } catch {
        // Fallback to /index.html if subpath request throws
        try {
          const spaUrl = new URL('/index.html', request.url);
          return await env.ASSETS.fetch(new Request(spaUrl.toString(), {
            method: 'GET',
            headers: request.headers
          }));
        } catch {
          return new Response('Asset binding error', { status: 500 });
        }
      }
    }

    return new Response('Static asset binding unavailable', { status: 500 });
  }
};

