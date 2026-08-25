import React, { useEffect } from 'react';
import { projectsData } from '../data/projects';
import { stackData } from '../data/stack';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { DecisionCard } from '../components/ui/DecisionCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GithubIcon } from '../components/ui/Icons';
import { updatePageSEO } from '../utils/seo';
import {
  Code2,
  GitBranch,
  Server,
  Database,
  Cpu,
  FileText,
  CheckCircle2,
  Terminal,
  Shield,
  Layers,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface EngineeringPageProps {
  onNavigate: (path: string) => void;
}

export const EngineeringPage: React.FC<EngineeringPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    updatePageSEO(
      'Engineering Pathway & Technical Architecture | BuildWithAfolayan',
      'For hiring managers, CTOs, and technical evaluators: Explore system design principles, API specifications, code quality, and engineering trade-offs.',
      '/engineering'
    );
  }, []);

  const featuredFlow = projectsData[0].architecture; // OmniFlow

  const engineeringPrinciples = [
    {
      title: 'Type Safety & Strict Contracts',
      desc: 'TypeScript on the frontend, Pydantic/FastAPI and Zod on backends. Zero implicit anys, compile-time checks for all API schemas, and strict serialization boundaries.'
    },
    {
      title: 'Idempotency by Default',
      desc: 'All event handlers and background tasks enforce atomic distributed locking and idempotency keys to prevent race conditions during network retries.'
    },
    {
      title: 'Deterministic Verification Over Hallucination',
      desc: 'AI and LLMs are treated as unstructured parsers, wrapped inside strict deterministic mathematical checksums and human-in-the-loop fallback channels.'
    },
    {
      title: 'Sub-Second Performance & Edge Caching',
      desc: 'Pre-rendered static HTML, edge function verification, zero-bundle bloat, and minimal client JavaScript delivering 100/100 Core Web Vitals.'
    }
  ];

  const githubRepos = [
    {
      name: 'omniflow-dispatch-engine',
      desc: 'FastAPI + Redis Queue + PostgreSQL event-driven webhook handler with distributed idempotency locks and DLQ monitoring.',
      stars: '48',
      forks: '12',
      tech: 'Python / FastAPI / Redis',
      url: 'https://github.com/buildwithafolayan/omniflow-dispatch-engine'
    },
    {
      name: 'docustream-invoice-extractor',
      desc: 'Zod-validated document AI extraction engine syncing structured invoice line items directly to ERP ledgers with Slack exception handlers.',
      stars: '34',
      forks: '8',
      tech: 'TypeScript / Node.js / Claude',
      url: 'https://github.com/buildwithafolayan/docustream-invoice-extractor'
    },
    {
      name: 'vanguard-commerce-platform',
      desc: 'Next.js 14 headless B2B commerce platform with sub-second parametric search, volume pricing matrices, and PDF quote generation.',
      stars: '62',
      forks: '19',
      tech: 'Next.js / TypeScript / Supabase',
      url: 'https://github.com/buildwithafolayan/vanguard-commerce-platform'
    }
  ];

  return (
    <div className="engineering-page animate-fade-in">
      {/* Hero */}
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
            <span className="badge badge-blue">
              <Terminal size={14} /> For Engineering Managers & Technical Hiring Teams
            </span>
            <span className="badge badge-emerald">Open for Senior Roles & Solutions Engineering</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', marginBottom: 'var(--space-4)' }}>
            How I Think As An Engineer
          </h1>

          <p className="text-lead" style={{ maxWidth: '840px', marginBottom: 'var(--space-8)' }}>
            I don’t just stitch APIs together. I build maintainable, type-safe, fault-tolerant distributed systems designed around clean architectural boundaries, clear trade-offs, and measurable reliability.
          </p>

          <div className="flex items-center gap-4" style={{ flexWrap: 'wrap' }}>
            <Button
              variant="primary"
              icon={<FileText size={16} />}
              onClick={() => onNavigate('/resume')}
            >
              View Full Engineering Resume / CV
            </Button>
            <a
              href="https://github.com/buildwithafolayan"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GithubIcon size={16} /> Explore GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* Core Engineering Principles */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Core Standards</span>
            <h2 className="section-title">Architectural Principles</h2>
            <p className="section-description">
              The foundational design decisions applied across every backend service, data model, and user interface.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {engineeringPrinciples.map((p, idx) => (
              <div key={idx} className="card" style={{ padding: 'var(--space-6)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-blue)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                  0{idx + 1}. STANDARD
                </div>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{p.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive System Design Blueprint */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">System Design Spotlight</span>
            <h2 className="section-title">Distributed Ingestion & Queue Pipeline</h2>
            <p className="section-description">
              Click on each node to inspect protocols, concurrency protections, and storage guarantees.
            </p>
          </div>

          <ArchitectureDiagram flow={featuredFlow} />
        </div>
      </section>

      {/* Engineering Decision Log */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Engineering Discipline</span>
            <h2 className="section-title">Production Decision Log & Trade-Offs</h2>
            <p className="section-description">
              Real architectural decisions made under production constraints.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {projectsData.flatMap((p) => p.technicalDecisions).slice(0, 4).map((dec, idx) => (
              <DecisionCard key={idx} decision={dec} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Code Repositories */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="section-label">Code Repositories</span>
              <h2 className="section-title">Public Repositories & Implementations</h2>
              <p className="section-description">
                Inspect type safety, test coverage, and documentation in production-ready repositories.
              </p>
            </div>

            <a
              href="https://github.com/buildwithafolayan"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GithubIcon size={16} /> View All on GitHub
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {githubRepos.map((repo) => (
              <div key={repo.name} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)' }}>
                    <div className="flex items-center gap-2">
                      <GitBranch size={16} style={{ color: 'var(--accent-blue)' }} />
                      <strong style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-mono)' }}>
                        {repo.name}
                      </strong>
                    </div>
                    <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>PUBLIC</span>
                  </div>

                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 'var(--space-4)' }}>
                    {repo.desc}
                  </p>
                </div>

                <div style={{ paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {repo.tech}
                  </span>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-blue)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
                  >
                    Code <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiter / Hiring Manager CTA */}
      <section className="section section-contrast text-center">
        <div className="container">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-3)' }}>
              Looking for a high-impact technical contributor or solutions engineer?
            </h2>
            <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
              I am open to technical leadership, solutions engineering, and system design advisory engagements.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
                onClick={() => onNavigate('/contact')}
              >
                Schedule Technical Discussion
              </Button>
              <Button
                variant="secondary"
                size="lg"
                style={{ backgroundColor: 'transparent', color: '#F8FAFC', borderColor: '#475569' }}
                onClick={() => onNavigate('/resume')}
              >
                View Interactive Resume
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
