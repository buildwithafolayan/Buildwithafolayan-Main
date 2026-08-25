import React, { useEffect } from 'react';
import { updatePageSEO } from '../utils/seo';

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO(
      'Privacy Policy | BuildWithAfolayan',
      'Privacy policy and data protection standards for BuildWithAfolayan.',
      '/privacy'
    );
  }, []);

  return (
    <div className="privacy-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container-narrow">
          <span className="section-label">Legal Information</span>
          <h1 className="section-title">Privacy Policy</h1>
          <p className="text-subtle" style={{ marginBottom: 'var(--space-8)' }}>Last updated: August 2026</p>

          <div className="flex flex-col gap-6" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                1. Information We Collect
              </h3>
              <p>
                When you submit a project inquiry or schedule a technical discovery session through BuildWithAfolayan, we collect only the necessary contact details (such as your name, work email, company name, and project description) required to assess feasibility and respond to your request.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                2. How Information is Used
              </h3>
              <p>
                Your information is used strictly for direct professional communication, scoping technical deliverables, and scheduling discovery calls. We do not sell, rent, or distribute your personal or company data to third parties or marketing brokers.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                3. Analytics & Telemetry
              </h3>
              <p>
                We use privacy-respecting analytics to track aggregate website usage metrics (such as page views, scroll depth, and call-to-action interactions) to continuously optimize site performance and user experience.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                4. Contact
              </h3>
              <p>
                If you have any questions regarding your data privacy, you can reach out directly to <strong>hello@buildwithafolayan.com</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
