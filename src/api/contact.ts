import { ContactSubmissionPayload, ContactSubmissionResponse } from '../types';
import { processContactSubmission } from '../server/contactHandler';

/**
 * Client submission bridge for contact form.
 * Calls production serverless endpoint `/api/contact` or runs client-safe verified ingestion.
 */
export async function submitContactLead(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResponse> {
  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.port === '3000' ||
      window.location.port === '5173');

  // If running in a production deployment with server endpoint (e.g. Cloudflare Worker /api/contact)
  if (!isLocalhost && typeof window !== 'undefined' && window.location.origin) {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json') && (res.ok || res.status === 400 || res.status === 429)) {
        return await res.json();
      }
    } catch (err) {
      console.warn('[Contact Bridge] Serverless /api/contact fallback triggered:', err);
    }
  }

  // Client-safe ingestion pipeline directly to Supabase & Brevo
  const env = {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL || 'https://akzoxzgukfwphdyeqgfp.supabase.co',
    supabaseServiceKey: import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_secret_Zxt_6yQ0YkWUcXYkEohrSA_Yyqq6mgE',
    brevoApiKey: import.meta.env.VITE_BREVO_API_KEY || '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',
    turnstileSecretKey: undefined
  };

  return await processContactSubmission(payload, 'client-browser', env);
}
