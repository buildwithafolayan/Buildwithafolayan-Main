import React, { useEffect } from 'react';
import { getProjectBySlug } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { DecisionCard } from '../components/ui/DecisionCard';
import { MetricCard } from '../components/ui/MetricCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GithubIcon } from '../components/ui/Icons';
import { updatePageSEO, generateBreadcrumbSchema } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Code2,
  Quote,
  Layers,
  Terminal
} from 'lucide-react';

interface CaseStudyDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ slug, onNavigate }) => {
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (!project) return;
    updatePageSEO({
      title: `${project.title} — Case Study`,
      description: project.summary,
      canonicalPath: `/work/${project.slug}`,
      structuredData: generateBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
        { name: project.title, path: `/work/${project.slug}` }
      ])
    });
  }, [project]);

  if (!project) {
    return <NotFoundPage onNavigate={onNavigate} resourceType="project" requestedSlug={slug} />;
  }

  return (
    <div className="case-study-detail animate-fade-in">
      {/* Header Section */}
      <section className="section section-hero section-bordered">
        <div className="container">
          <button
            type="button"
            onClick={() => onNavigate('/work')}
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
            <ArrowLeft size={16} /> Back to Selected Work
          </button>

          <div style={{ maxWidth: '880px' }}>
            <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
              <Badge variant="blue">{project.category}</Badge>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {project.timeline} Duration
              </span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Role: <strong>{project.role}</strong>
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', marginBottom: 'var(--space-4)' }}>
              {project.title}
            </h1>

            <p className="text-lead" style={{ marginBottom: 'var(--space-6)' }}>
              {project.summary}
            </p>

            {/* Technologies */}
            <div className="flex items-center gap-2" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
              {project.technologies.map((t) => (
                <span key={t} className="badge" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <GithubIcon size={14} /> Technical Overview
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <ExternalLink size={14} /> Live Deployment
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Case Study Body */}
      <section className="section section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-12">
            {/* The Problem Breakdown */}
            <div className="card" style={{ borderLeft: '4px solid #EF4444' }}>
              <div className="section-label" style={{ color: '#EF4444' }}>Diagnosis</div>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>The Problem & Operational Cost</h3>
              
              <div className="flex flex-col gap-4">
                <div>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    What Was Broken:
                  </strong>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {project.problem.broken}
                  </p>
                </div>

                <div>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    What Was Inefficient:
                  </strong>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {project.problem.inefficient}
                  </p>
                </div>

                <div>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    What Was Missing:
                  </strong>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {project.problem.missing}
                  </p>
                </div>

                <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: '#EF4444', fontFamily: 'var(--font-mono)' }}>
                    Cost to Business:
                  </strong>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-primary)', marginTop: '0.2rem', fontWeight: 600 }}>
                    {project.problem.costingClient}
                  </p>
                </div>
              </div>
            </div>

            {/* The Solution & Engineering Objectives */}
            <div className="card" style={{ borderLeft: '4px solid var(--accent-emerald)' }}>
              <div className="section-label section-label-emerald">Architecture & Build</div>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>The Solution & System Blueprint</h3>

              <div className="flex flex-col gap-4">
                <div>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Engineering Objective:
                  </strong>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {project.objective}
                  </p>
                </div>

                <div>
                  <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
                    Deployed Solution:
                  </strong>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {project.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Architecture Flow */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">System Topology</span>
            <h2 className="section-title">Interactive System Architecture</h2>
            <p className="section-description">
              A high-throughput pipeline designed for zero data loss, idempotency, and sub-second execution.
            </p>
          </div>

          <ArchitectureDiagram flow={project.architecture} />
        </div>
      </section>

      {/* Technical Decisions & Tradeoffs (Section 10) */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Engineering Rigor</span>
            <h2 className="section-title">Trade-offs & Implementation Decisions</h2>
            <p className="section-description">
              Real software engineering is making the right trade-offs for latency, consistency, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {project.technicalDecisions.map((decision, idx) => (
              <DecisionCard key={idx} decision={decision} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Results & Quantified Metrics */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">Project Outcomes & Metrics</span>
            <h2 className="section-title">Measurable Business Outcomes</h2>
            <p className="section-description">{project.results.summary}</p>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {project.results.metrics.map((m, idx) => (
              <MetricCard key={idx} metric={m} variant={idx % 2 === 0 ? 'emerald' : 'blue'} />
            ))}
          </div>
        </div>
      </section>

      {/* Evidence & Technical Walkthrough */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Production Evidence</span>
            <h2 className="section-title">Code Snippets & System Implementation</h2>
            <p className="section-description">{project.evidence.description}</p>
          </div>

          <div className="flex flex-col gap-6">
            {project.evidence.items.map((item, idx) => (
              <div key={idx} className="card" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)' }}>
                  <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>{item.title}</h4>
                  <Badge variant="neutral">{item.previewType.toUpperCase()}</Badge>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                  {item.caption}
                </p>

                {item.codeSnippet && (
                  <pre
                    style={{
                      backgroundColor: 'var(--bg-contrast)',
                      color: '#F8FAFC',
                      padding: 'var(--space-4)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                      overflowX: 'auto',
                      border: '1px solid #334155'
                    }}
                  >
                    <code>{item.codeSnippet}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What I Learned & Reflection */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-8">
            <div className="card" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div className="section-label">Engineering Reflection</div>
              <h4 style={{ marginBottom: 'var(--space-2)' }}>What I Learned</h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                "{project.whatLearned}"
              </p>
            </div>

            {project.testimonial && (
              <div className="card" style={{ backgroundColor: 'var(--bg-surface)' }}>
                <div className="section-label section-label-emerald">Client Endorsement</div>
                <blockquote style={{ margin: 0, fontStyle: 'italic', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
                  "{project.testimonial.quote}"
                </blockquote>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>{project.testimonial.author}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {project.testimonial.role}, {project.testimonial.company}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contextual CTA */}
      <section className="section section-contrast text-center">
        <div className="container">
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-3)' }}>
              Need something similar for your business?
            </h2>
            <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
              Let's diagnose your current system, map the requirements, and build a dependable solution.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
                onClick={() => onNavigate('/contact')}
              >
                Discuss a Project
              </Button>
              <Button
                variant="secondary"
                size="lg"
                style={{ backgroundColor: 'transparent', color: '#F8FAFC', borderColor: '#475569' }}
                onClick={() => onNavigate('/work')}
              >
                View More Projects
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
