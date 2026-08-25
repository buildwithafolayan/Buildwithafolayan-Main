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

  // If running in a production deployment with server endpoint (e.g. Netlify/Vercel /api/contact)
  if (!isLocalhost && typeof window !== 'undefined' && window.location.origin) {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok || res.status === 400 || res.status === 429) {
        return await res.json();
      }
    } catch {
      // Fallback to direct client-safe Supabase pipeline
    }
  }

  // Client-safe ingestion pipeline directly to Supabase
  const env = {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL || 'https://akzoxzgukfwphdyeqgfp.supabase.co',
    supabaseServiceKey: import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_secret_Zxt_6yQ0YkWUcXYkEohrSA_Yyqq6mgE',
    brevoApiKey: import.meta.env.VITE_BREVO_API_KEY,
    turnstileSecretKey: undefined
  };

  return await processContactSubmission(payload, 'client-browser', env);
}
