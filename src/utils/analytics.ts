// Section P0.10: Analytics & Event Tracking Architecture

export type AnalyticsEventType =
  | 'page_view'
  | 'primary_cta_click'
  | 'contact_form_start'
  | 'contact_form_submit'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'booking_open'
  | 'booking_started'
  | 'booking_completed'
  | 'project_view'
  | 'case_study_view'
  | 'github_click'
  | 'resume_click'
  | 'resume_view'
  | 'resume_download'
  | 'outbound_link_click'
  | 'newsletter_signup'
  | 'cta_click'
  | 'mode_switch';

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, any> }) => void;
    posthog?: {
      capture: (eventName: string, properties?: Record<string, any>) => void;
    };
    clarity?: (action: string, ...args: any[]) => void;
  }
}

export function trackEvent(eventName: AnalyticsEventType, properties?: Record<string, any>) {
  if (typeof window !== 'undefined') {
    // 1. Plausible Analytics integration if present
    if (typeof window.plausible === 'function') {
      try {
        window.plausible(eventName, { props: properties });
      } catch (err) {
        console.warn('[Analytics] Plausible error:', err);
      }
    }

    // 2. PostHog integration if present
    if (window.posthog && typeof window.posthog.capture === 'function') {
      try {
        window.posthog.capture(eventName, properties);
      } catch (err) {
        console.warn('[Analytics] PostHog error:', err);
      }
    }

    // 3. Microsoft Clarity custom event tagging
    if (typeof window.clarity === 'function') {
      try {
        window.clarity('event', eventName);
      } catch (err) {
        console.warn('[Analytics] Clarity error:', err);
      }
    }

    // 4. Custom browser event for internal reactivity
    window.dispatchEvent(
      new CustomEvent('analytics_event', {
        detail: { eventName, properties, timestamp: new Date().toISOString() }
      })
    );

    // Development log
    if (import.meta.env.DEV) {
      console.log(`[Analytics Event] ${eventName}:`, properties || {});
    }
  }
}
