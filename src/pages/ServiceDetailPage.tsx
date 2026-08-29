import React, { useEffect } from 'react';
import { getServiceById } from '../data/services';
import { getProjectBySlug } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { updatePageSEO } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Cpu,
  Layers,
  ShieldCheck
} from 'lucide-react';

interface ServiceDetailPageProps {
  serviceId: string;
  onNavigate: (path: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId, onNavigate }) => {
  const service = getServiceById(serviceId);
  const relatedProject = service?.relatedCaseStudySlug
    ? getProjectBySlug(service.relatedCaseStudySlug)
    : null;

  useEffect(() => {
    if (!service) return;
    updatePageSEO({
      title: `${service.title} | BuildWithAfolayan`,
      description: service.overview,
      canonicalPath: `/services/${service.id}`,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.overview,
        provider: {
          '@type': 'Person',
          name: 'Favour Afolayan',
          url: 'https://buildwithafolayan.com'
        }
      }
    });
  }, [service]);

  if (!service) {
    return <NotFoundPage onNavigate={onNavigate} resourceType="service" requestedSlug={serviceId} />;
  }

  return (
    <div className="service-detail animate-fade-in">
      {/* Header */}
      <section className="section section-hero section-bordered">
        <div className="container">
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: 'var(--space-6)'
            }}
          >
            <ArrowLeft size={16} /> Back to What I Build
          </button>

          <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-3)' }}>
            <Badge variant="blue">{service.category}</Badge>
            <span className="badge badge-emerald">Bespoke Technical Solution</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 'var(--space-4)' }}>
            {service.title}
          </h1>

          <p className="text-lead" style={{ maxWidth: '840px', marginBottom: 'var(--space-6)' }}>
            {service.overview}
          </p>

          <div className="flex items-center gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
              onClick={() => onNavigate('/contact')}
            >
              Start a Project
            </Button>
            {relatedProject && (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate(`/work/${relatedProject.slug}`)}
              >
                View Case Study Proof →
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Problem & Solution Breakdown */}
      <section className="section section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-12">
            <div className="card" style={{ borderLeft: '4px solid #EF4444' }}>
              <div className="section-label" style={{ color: '#EF4444' }}>The Business Problem</div>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>What This Solves</h3>
              <div className="flex flex-col gap-3">
                {service.problemSolved.map((prob, idx) => (
                  <div key={idx} className="flex items-start gap-2" style={{ fontSize: 'var(--text-sm)' }}>
                    <AlertCircle size={16} style={{ color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{prob}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ borderLeft: '4px solid var(--accent-emerald)' }}>
              <div className="section-label section-label-emerald">The Engineering Approach</div>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Why It's Different</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                {service.howItDiffers}
              </p>
              <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--accent-blue)' }}>
                  Technical Discipline:
                </span>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  {service.engineeringApproach}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Blueprint Example */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">Representative Blueprint</span>
            <h2 className="section-title">Reference Architecture</h2>
            <p className="section-description">
              A breakdown of how this capability is architected for speed, fault tolerance, and business clarity.
            </p>
          </div>

          <ArchitectureDiagram flow={service.architectureExample} />
        </div>
      </section>

      {/* What is Included / Deliverables */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Deliverables & Scope</span>
            <h2 className="section-title">What You Receive</h2>
            <p className="section-description">
              Everything required to go from planning to reliable production operations.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {service.whatIsIncluded.map((item, idx) => (
              <div key={idx} className="card" style={{ padding: 'var(--space-5)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 500 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contextual CTA */}
      <section className="section section-contrast text-center">
        <div className="container">
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-3)' }}>
              Ready to engineer your {service.title.toLowerCase()}?
            </h2>
            <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
              Let’s schedule a technical discovery call to review your current setup and scope the solution.
            </p>
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
              onClick={() => onNavigate('/contact')}
            >
              Start a Conversation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
