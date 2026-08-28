import { ContactSubmissionPayload, ContactSubmissionResponse } from '../types';

/**
 * Client submission bridge for contact form.
 * Dispatches the contact payload to the backend serverless endpoint `/api/contact`.
 * Never bundles backend logic or private API keys into client code.
 */
export async function submitContactLead(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResponse> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data: ContactSubmissionResponse = await res.json();
      return data;
    }

    if (!res.ok) {
      return {
        success: false,
        errorType: 'server',
        message: `Submission failed (${res.status}). Please try again or email admin@buildwithafolayan.com directly.`
      };
    }

    return {
      success: true,
      message: 'Your inquiry has been received. We will respond within 24 hours.'
    };
  } catch (err: unknown) {
    console.error('[Contact Bridge] Network error during submission:', err);
    return {
      success: false,
      errorType: 'server',
      message: 'Unable to reach the server. Please check your internet connection or email us directly at admin@buildwithafolayan.com.'
    };
  }
}

