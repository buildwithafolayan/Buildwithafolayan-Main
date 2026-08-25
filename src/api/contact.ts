import { ContactSubmissionPayload, ContactSubmissionResponse } from '../types';
import { processContactSubmission } from '../server/contactHandler';

/**
 * Client submission bridge for contact form.
 * Calls production serverless endpoint `/api/contact` or runs client-safe verified ingestion.
 */
export async function submitContactLead(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResponse> {
  // If running in a full-stack deployment with server endpoint
  if (typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('localhost:5173')) {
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
      // Fallback to internal pipeline handler
    }
  }

  // Client-safe execution with environment variables from Vite if configured
  const env = {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
    supabaseServiceKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    turnstileSecretKey: undefined // Secrets stay on server
  };

  return await processContactSubmission(payload, 'client-browser', env);
}
