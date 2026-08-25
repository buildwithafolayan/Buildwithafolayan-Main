import React, { useState, useEffect } from 'react';
import { ContactFormData, ContactSubmissionPayload, ContactSubmissionResponse } from '../types';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CalendarScheduler } from '../components/ui/CalendarScheduler';
import { submitContactLead } from '../api/contact';
import { updatePageSEO } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import {
  Send,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
  Mail,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

type SubmissionState =
  | 'idle'
  | 'validating'
  | 'submitting'
  | 'success'
  | 'recoverable_error'
  | 'server_error'
  | 'rate_limited';

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    needCategory: 'Custom Websites',
    problemToSolve: '',
    budget: '',
    preferredTimeline: '',
    phone: '',
    preferredEngagement: 'Fixed-Scope Delivery',
    consentAgreed: true
  });

  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [showCalendar, setShowCalendar] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');

  // Attribution Data captured on mount
  const [attribution, setAttribution] = useState<{
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    utmContent?: string;
    referrer?: string;
    landingPage?: string;
  }>({});

  useEffect(() => {
    updatePageSEO(
      'Start a Project & Contact | BuildWithAfolayan',
      'Start a conversation with Favour Afolayan. Direct inquiry intake with real-time lead processing and architecture discovery.',
      '/contact'
    );

    // Capture URL params and referrer for attribution
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      setAttribution({
        utmSource: urlParams.get('utm_source') || undefined,
        utmMedium: urlParams.get('utm_medium') || undefined,
        utmCampaign: urlParams.get('utm_campaign') || undefined,
        utmContent: urlParams.get('utm_content') || undefined,
        referrer: document.referrer || undefined,
        landingPage: window.location.pathname
      });
    }

    trackEvent('contact_form_start');
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear specific field error when typing
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side quick validation
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Please enter a valid work email.';
    if (!formData.problemToSolve.trim() || formData.problemToSolve.trim().length < 10) {
      errors.problemToSolve = 'Please provide at least 10 characters describing the project.';
    }
    if (!formData.consentAgreed) {
      errors.consentAgreed = 'You must agree to the privacy policy to submit.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmissionState('validating');
      return;
    }

    setFieldErrors({});
    setSubmissionState('submitting');

    trackEvent('contact_form_submit', {
      category: formData.needCategory,
      hasCompany: !!formData.company,
      utmSource: attribution.utmSource
    });

    const payload: ContactSubmissionPayload = {
      name: formData.name,
      email: formData.email,
      company: formData.company || undefined,
      projectType: formData.needCategory,
      message: formData.problemToSolve,
      budget: formData.budget || undefined,
      timeline: formData.preferredTimeline || undefined,
      phone: formData.phone || undefined,
      preferredEngagement: formData.preferredEngagement || undefined,
      source: 'buildwithafolayan_v2_contact_page',
      page: '/contact',
      landingPage: attribution.landingPage || '/',
      utmSource: attribution.utmSource,
      utmMedium: attribution.utmMedium,
      utmCampaign: attribution.utmCampaign,
      utmContent: attribution.utmContent,
      referrer: attribution.referrer,
      submittedAt: new Date().toISOString(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      consentAgreed: !!formData.consentAgreed,
      honeypot: honeypot,
      idempotencyKey: `sub_${formData.email.toLowerCase()}_${Date.now()}`
    };

    try {
      const response: ContactSubmissionResponse = await submitContactLead(payload);

      if (response.success) {
        setSubmittedLeadId(response.leadId || '');
        setSubmissionState('success');
        trackEvent('contact_form_success', { leadId: response.leadId });
      } else {
        if (response.errorType === 'rate_limit') {
          setSubmissionState('rate_limited');
          setErrorMessage(response.message);
        } else if (response.errorType === 'validation' && response.errors) {
          setFieldErrors(response.errors);
          setSubmissionState('recoverable_error');
          setErrorMessage(response.message);
        } else {
          setSubmissionState('server_error');
          setErrorMessage(response.message || 'An unexpected error occurred. Please try again.');
        }
        trackEvent('contact_form_error', { type: response.errorType });
      }
    } catch {
      setSubmissionState('server_error');
      setErrorMessage('Network transmission error. Please retry or email directly.');
      trackEvent('contact_form_error', { type: 'network_exception' });
    }
  };

  return (
    <div className="contact-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-12">
            {/* Left Column: Direct Expectations & Professional Positioning */}
            <div>
              <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
                <span className="badge badge-emerald">Direct Response Guarantee</span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Response in &lt; 24 hrs
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', marginBottom: 'var(--space-4)' }}>
                Tell me what you're trying to build or fix.
              </h1>

              <p className="text-lead" style={{ marginBottom: 'var(--space-6)' }}>
                Whether you need a high-converting web platform, an automated document pipeline, or backend systems architecture, we'll map the exact scope, data contracts, and milestones.
              </p>

              {/* Expectations Panel */}
              <div className="card" style={{ backgroundColor: 'var(--bg-surface)', padding: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
                <h4 style={{ fontSize: 'var(--text-sm)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>
                  What Happens Next:
                </h4>
                <div className="flex flex-col gap-3" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '1px' }} />
                    <span><strong>1. Architecture & Feasibility Review:</strong> I will personally analyze your problem requirements and system integration points.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '1px' }} />
                    <span><strong>2. 30-Minute Discovery Session:</strong> We'll align on scope, deliverables, timeline constraints, and architecture blueprints.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '1px' }} />
                    <span><strong>3. Fixed-Scope Proposal:</strong> A transparent roadmap with clear milestone deliverables.</span>
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div>Direct Mailbox: <strong>admin@buildwithafolayan.com</strong></div>
                <div>Alternative Booking: <button type="button" onClick={() => setShowCalendar(true)} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-blue)', cursor: 'pointer', fontWeight: 600 }}>Reserve discovery session via Cal.com →</button></div>
              </div>
            </div>

            {/* Right Column: High-Trust Frictionless Form / Real States */}
            <div>
              <div
                className="card"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  padding: 'var(--space-8)',
                  boxShadow: 'var(--shadow-lg)'
                }}
              >
                {submissionState !== 'success' ? (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-1)' }}>
                      <h3 style={{ fontSize: 'var(--text-xl)', margin: 0 }}>
                        Start a Project
                      </h3>
                      <span className="badge badge-subtle" style={{ fontSize: '0.7rem' }}>
                        Step 1 of 2
                      </span>
                    </div>

                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-5)' }}>
                      No 15-field bureaucratic forms. Just the essential context to begin.
                    </p>

                    {/* Anti-spam hidden honeypot */}
                    <div style={{ display: 'none', visibility: 'hidden' }} aria-hidden="true">
                      <label htmlFor="website_url_hp">Leave this field blank</label>
                      <input
                        type="text"
                        id="website_url_hp"
                        name="website_url_hp"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* Global Error Notice for rate limits or server errors */}
                    {(submissionState === 'rate_limited' || submissionState === 'server_error') && (
                      <div
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.1)',
                          border: '1px solid rgba(239, 68, 68, 0.3)',
                          borderRadius: 'var(--radius-md)',
                          padding: 'var(--space-3) var(--space-4)',
                          marginBottom: 'var(--space-4)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 'var(--space-2)',
                          color: '#EF4444',
                          fontSize: 'var(--text-xs)'
                        }}
                      >
                        <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <strong>{submissionState === 'rate_limited' ? 'Rate Limit Active' : 'Submission Notice'}</strong>
                          <p style={{ margin: '2px 0 0', lineHeight: 1.4 }}>{errorMessage}</p>
                          {submissionState === 'rate_limited' && (
                            <a
                              href="mailto:admin@buildwithafolayan.com"
                              style={{ display: 'inline-block', marginTop: '6px', color: 'inherit', fontWeight: 700, textDecoration: 'underline' }}
                            >
                              Email directly: admin@buildwithafolayan.com
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Field 1: Name */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                      <label htmlFor="name" className="form-label" style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>
                        Your Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={submissionState === 'submitting'}
                        style={{
                          width: '100%',
                          borderColor: fieldErrors.name ? '#EF4444' : undefined
                        }}
                      />
                      {fieldErrors.name && (
                        <span style={{ fontSize: '0.7rem', color: '#EF4444', marginTop: '2px', display: 'block' }}>
                          {fieldErrors.name}
                        </span>
                      )}
                    </div>

                    {/* Field 2: Email */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                      <label htmlFor="email" className="form-label" style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>
                        Work Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="alex@company.com"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={submissionState === 'submitting'}
                        style={{
                          width: '100%',
                          borderColor: fieldErrors.email ? '#EF4444' : undefined
                        }}
                      />
                      {fieldErrors.email && (
                        <span style={{ fontSize: '0.7rem', color: '#EF4444', marginTop: '2px', display: 'block' }}>
                          {fieldErrors.email}
                        </span>
                      )}
                    </div>

                    {/* Field 3: Company */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                      <label htmlFor="company" className="form-label" style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>
                        Company / Organization <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="e.g. Acme Logistics or Startup"
                        className="form-input"
                        value={formData.company}
                        onChange={handleChange}
                        disabled={submissionState === 'submitting'}
                        style={{ width: '100%' }}
                      />
                    </div>

                    {/* Field 4: Category */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                      <label htmlFor="needCategory" className="form-label" style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>
                        Area of Interest *
                      </label>
                      <select
                        id="needCategory"
                        name="needCategory"
                        className="form-select"
                        value={formData.needCategory}
                        onChange={handleChange}
                        disabled={submissionState === 'submitting'}
                        style={{ width: '100%' }}
                      >
                        <option value="Custom Websites">Custom Websites & Web Platforms</option>
                        <option value="Workflow Automation">Workflow Automation & Document AI</option>
                        <option value="Backend Systems">Backend Systems & API Architecture</option>
                        <option value="Business Tools">Internal Operations & Dispatch Tools</option>
                        <option value="Engineering Role">Technical Solutions / Engineering Hiring</option>
                      </select>
                    </div>

                    {/* Field 5: Project Details */}
                    <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                      <label htmlFor="problemToSolve" className="form-label" style={{ display: 'block', fontSize: 'var(--text-xs)', fontWeight: 600, marginBottom: 'var(--space-1)' }}>
                        What are you trying to build or fix? *
                      </label>
                      <textarea
                        id="problemToSolve"
                        name="problemToSolve"
                        required
                        rows={3}
                        placeholder="Briefly describe what is currently broken, slow, or missing in your systems..."
                        className="form-textarea"
                        value={formData.problemToSolve}
                        onChange={handleChange}
                        disabled={submissionState === 'submitting'}
                        style={{
                          width: '100%',
                          borderColor: fieldErrors.problemToSolve ? '#EF4444' : undefined
                        }}
                      />
                      {fieldErrors.problemToSolve && (
                        <span style={{ fontSize: '0.7rem', color: '#EF4444', marginTop: '2px', display: 'block' }}>
                          {fieldErrors.problemToSolve}
                        </span>
                      )}
                    </div>

                    {/* Legal / Consent Statement (P0.16) */}
                    <div style={{ marginBottom: 'var(--space-5)' }}>
                      <label className="flex items-start gap-2" style={{ cursor: 'pointer', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                        <input
                          type="checkbox"
                          name="consentAgreed"
                          checked={formData.consentAgreed}
                          onChange={handleChange}
                          style={{ marginTop: '2px' }}
                        />
                        <span>
                          By submitting this form, you agree that I can use the information you provide to respond to your project inquiry. View{' '}
                          <button
                            type="button"
                            onClick={() => onNavigate('/privacy')}
                            style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-blue)', textDecoration: 'underline', cursor: 'pointer', fontSize: 'inherit' }}
                          >
                            Privacy Policy
                          </button>.
                        </span>
                      </label>
                      {fieldErrors.consentAgreed && (
                        <span style={{ fontSize: '0.7rem', color: '#EF4444', marginTop: '2px', display: 'block' }}>
                          {fieldErrors.consentAgreed}
                        </span>
                      )}
                    </div>

                    {/* Primary Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      style={{ width: '100%' }}
                      icon={
                        submissionState === 'submitting' ? (
                          <RefreshCw size={16} className="animate-spin" />
                        ) : (
                          <Send size={16} />
                        )
                      }
                      disabled={submissionState === 'submitting'}
                    >
                      {submissionState === 'submitting'
                        ? 'Validating & Persisting...'
                        : 'Send Project Details'}
                    </Button>
                  </form>
                ) : (
                  /* =========================================================
                     P0.7 — Success State (Verified Receipt & Cal.com Option)
                     ========================================================= */
                  <div className="animate-fade-in" style={{ textAlign: 'left' }}>
                    <div className="flex items-center gap-2" style={{ color: 'var(--accent-emerald)', marginBottom: 'var(--space-3)' }}>
                      <CheckCircle2 size={24} />
                      <h3 style={{ fontSize: 'var(--text-xl)', margin: 0 }}>Project Details Received</h3>
                    </div>

                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                      Thank you, <strong>{formData.name}</strong>. Your project requirements have been recorded in our intake system (Reference: <code style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{submittedLeadId}</code>).
                    </p>

                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 'var(--space-6)' }}>
                      A confirmation email has been dispatched to <strong>{formData.email}</strong>. I will personally review your specifications and reply within 24 business hours.
                    </p>

                    {/* Cal.com Discovery Option */}
                    <div
                      style={{
                        padding: 'var(--space-5)',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: 'var(--space-6)'
                      }}
                    >
                      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                        <div className="flex items-center gap-2">
                          <Calendar size={18} style={{ color: 'var(--accent-blue)' }} />
                          <strong style={{ fontSize: 'var(--text-sm)' }}>Optional: Fast-Track Discovery Call</strong>
                        </div>
                        <span className="badge badge-emerald">Available</span>
                      </div>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                        Prefer to jump straight into technical requirements? Select a real-time availability slot on Cal.com.
                      </p>

                      {!showCalendar ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => setShowCalendar(true)}
                          style={{ width: '100%' }}
                        >
                          Open Cal.com Discovery Schedule
                        </Button>
                      ) : (
                        <CalendarScheduler />
                      )}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSubmissionState('idle');
                        setShowCalendar(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          needCategory: 'Custom Websites',
                          problemToSolve: '',
                          budget: '',
                          preferredTimeline: '',
                          phone: '',
                          preferredEngagement: 'Fixed-Scope Delivery',
                          consentAgreed: true
                        });
                      }}
                    >
                      ← Submit another inquiry
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Calendar Section if requested */}
      {showCalendar && submissionState !== 'success' && (
        <section className="section section-bordered" style={{ backgroundColor: 'var(--bg-subtle)' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
              <h2>Schedule a Discovery Session</h2>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                Real-time 30-minute technical scope & feasibility call via Cal.com
              </p>
            </div>
            <CalendarScheduler />
          </div>
        </section>
      )}
    </div>
  );
};
