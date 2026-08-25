import React, { useEffect } from 'react';
import { updatePageSEO } from '../utils/seo';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO(
      'Terms of Service | BuildWithAfolayan',
      'Terms of service and engagement standards for BuildWithAfolayan.',
      '/terms'
    );
  }, []);

  return (
    <div className="terms-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container-narrow">
          <span className="section-label">Legal Standards</span>
          <h1 className="section-title">Terms of Service</h1>
          <p className="text-subtle" style={{ marginBottom: 'var(--space-8)' }}>Last updated: August 2026</p>

          <div className="flex flex-col gap-6" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                1. General Overview
              </h3>
              <p>
                BuildWithAfolayan provides professional technical solutions engineering, custom web platform development, workflow automation, backend system architecture, and internal business tooling services.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                2. Project Engagements & Deliverables
              </h3>
              <p>
                All client engagements operate under bespoke Master Services Agreements (MSA) and Statements of Work (SOW) specifying milestone deliverables, intellectual property transfers, and project timelines.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                3. Intellectual Property
              </h3>
              <p>
                Upon final invoice settlement, clients receive full ownership rights to custom source code, documentation, and operational assets built specifically for their project, as defined in their respective engagement agreement.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                4. Inquiries & Contact
              </h3>
              <p>
                For legal notices and contractual inquiries, contact <strong>hello@buildwithafolayan.com</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
