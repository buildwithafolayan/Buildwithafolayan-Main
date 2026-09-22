import React, { useEffect } from 'react';
import { experienceData } from '../data/experience';
import { stackData } from '../data/stack';
import { projectsData } from '../data/projects';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { updatePageSEO } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import {
  Printer,
  Download,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Phone
} from 'lucide-react';

interface ResumePageProps {
  onNavigate: (path: string) => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
  useEffect(() => {
    updatePageSEO(
      'Resume & Professional Profile | Favour Afolayan',
      'Curriculum Vitae and technical leadership profile of Favour Afolayan, Technical Solutions Engineer & Systems Architect.'
    );
    trackEvent('resume_view');
  }, []);

  const handlePrint = () => {
    trackEvent('resume_download');
    window.print();
  };

  return (
    <div className="resume-page animate-fade-in" style={{ paddingBottom: 'var(--space-16)' }}>
      {/* Action Header */}
      <section className="section section-tight section-subtle no-print" style={{ paddingTop: 'calc(var(--header-height) + var(--space-6))' }}>
        <div className="container flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: 'var(--space-1)' }}>
              Executive Profile & Technical CV
            </span>
            <h1 style={{ fontSize: 'var(--text-2xl)' }}>Professional Profile / Resume</h1>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              icon={<Printer size={16} />}
              onClick={handlePrint}
            >
              Print / Save as PDF
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigate('/contact')}
            >
              Contact Favour
            </Button>
          </div>
        </div>
      </section>

      {/* Printable Resume Container */}
      <div className="container" style={{ marginTop: 'var(--space-8)' }}>
        <div
          className="resume-container card"
          style={{
            backgroundColor: 'var(--bg-surface)',
            padding: 'var(--space-10)',
            maxWidth: '900px',
            margin: '0 auto',
            border: '1px solid var(--border-subtle)'
          }}
        >
          {/* Header */}
          <div style={{ borderBottom: '2px solid var(--text-primary)', paddingBottom: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
            <div className="flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div>
                <h1 style={{ fontSize: 'var(--text-3xl)', letterSpacing: '-0.02em', marginBottom: '0.2rem' }}>
                  Favour Afolayan
                </h1>
                <div style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--accent-blue)' }}>
                  Technical Solutions Engineer | Systems Architect
                </div>
              </div>

              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                <span className="flex items-center gap-1 justify-end">
                  <Mail size={12} /> admin@buildwithafolayan.com
                </span>
                <span className="flex items-center gap-1 justify-end">
                  <GithubIcon size={12} /> github.com/buildwithafolayan
                </span>
                <span className="flex items-center gap-1 justify-end">
                  <LinkedinIcon size={12} /> linkedin.com/in/favour-ayo-oluwa
                </span>
                <span className="flex items-center gap-1 justify-end">
                  <MapPin size={12} /> Remote / Worldwide
                </span>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>
              Executive Summary
            </h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Versatile Technical Solutions Engineer and Systems Architect with a track record of translating complex business requirements into high-throughput backend services, event-driven automation pipelines, and sub-second web platforms. Expert in TypeScript, Python, PostgreSQL, and cloud deployments with deep experience in idempotency, distributed task queues, and data integrity.
            </p>
          </div>

          {/* Technical Specialties Matrix */}
          <div style={{ marginBottom: 'var(--space-8)' }}>
            <h3 style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>
              Core Technical Competencies
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-3)', fontSize: 'var(--text-xs)' }}>
              <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Frontend & Web:</strong> TypeScript, React, Next.js, Headless Commerce, Core Web Vitals (100/100 LCP).
              </div>
              <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Backend & APIs:</strong> Python (FastAPI), Node.js, RESTful & GraphQL Contracts, OpenAPI.
              </div>
              <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Data & Queues:</strong> PostgreSQL, Supabase, Redis (BullMQ/Celery), TimescaleDB, PostGIS.
              </div>
              <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Cloud & Integrations:</strong> Docker, AWS (ECS, RDS, S3), Cloudflare Workers, Zod, Stripe B2B.
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div style={{ marginBottom: 'var(--space-8)' }}>
            <h3 style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>
              Professional Experience
            </h3>
            <div className="flex flex-col gap-6">
              {experienceData.filter((e) => e.type === 'Work').map((exp, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between" style={{ marginBottom: '0.2rem' }}>
                    <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                      {exp.role}
                    </strong>
                    <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {exp.period}
                    </span>
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                    {exp.organization}
                  </div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
                    {exp.description}
                  </p>
                  <ul style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Accreditations */}
          <div>
            <h3 style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>
              Education & Professional Certifications
            </h3>
            <div className="grid grid-cols-2 gap-4" style={{ fontSize: 'var(--text-xs)' }}>
              <div style={{ padding: 'var(--space-3)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>B.Sc. in Computer Science</strong>
                <div style={{ color: 'var(--accent-blue)', fontWeight: 600, marginTop: '2px' }}>University of Ibadan</div>
                <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>Algorithms, Distributed Systems & Software Architecture</div>
              </div>
              <div style={{ padding: 'var(--space-3)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>AWS Certified Solutions Architect (Associate)</strong>
                <div style={{ color: 'var(--accent-blue)', fontWeight: 600, marginTop: '2px' }}>Amazon Web Services (AWS)</div>
                <div style={{ color: 'var(--text-muted)', marginTop: '2px' }}>Cloud Infrastructure & Distributed Security</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
