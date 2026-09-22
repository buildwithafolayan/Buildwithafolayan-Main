import React, { useEffect, useState } from 'react';
import { projectsData } from '../data/projects';
import { servicesData } from '../data/services';
import { insightsData } from '../data/insights';
import { testimonialsData } from '../data/testimonials';
import { stackData } from '../data/stack';
import { ProofStrip } from '../components/layout/ProofStrip';
import { FinalCTA } from '../components/layout/FinalCTA';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ServiceCard } from '../components/cards/ServiceCard';
import { InsightCard } from '../components/cards/InsightCard';
import { TestimonialCard } from '../components/cards/TestimonialCard';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { DecisionCard } from '../components/ui/DecisionCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { updatePageSEO } from '../utils/seo';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Activity,
  Code2,
  Workflow,
  AlertTriangle,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  useEffect(() => {
    updatePageSEO(
      'Favour Afolayan | Technical Solutions Engineer & Business Systems Architect',
      'I build practical digital systems that make businesses easier to run and easier to grow. Custom Websites, AI Automations, Backend Systems & Internal Business Tools.'
    );
  }, []);

  const featuredProject = projectsData[0]; // OmniFlow
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  const filteredProjects =
    activeCategoryFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategoryFilter);

  const workStages = [
    { num: '01', name: 'Understand', desc: 'Diagnose the operational bottleneck, map existing processes, and quantify business objectives.' },
    { num: '02', name: 'Design', desc: 'Architect data contracts, component hierarchies, and user journeys with zero excess bloat.' },
    { num: '03', name: 'Build', desc: 'Write clean, type-safe, maintainable code in TypeScript, Python, and modern relational stores.' },
    { num: '04', name: 'Integrate', desc: 'Connect APIs, webhooks, authentication, payment gateways, and background queues.' },
    { num: '05', name: 'Test', desc: 'Verify cryptographic signatures, edge cases, error fallbacks, and performance under load.' },
    { num: '06', name: 'Launch', desc: 'Deploy to zero-downtime edge/cloud infrastructure with continuous monitoring and alerts.' },
    { num: '07', name: 'Improve', desc: 'Measure conversion metrics, optimize execution speed, and scale alongside business growth.' }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* =========================================================================
          01 — HERO SECTION (Sections 6, 7, 8)
          ========================================================================= */}
      <section className="section section-hero" style={{ paddingBottom: 'var(--space-12)' }}>
        <div className="container">
          <div className="grid grid-cols-2 gap-12 items-center">
            {/* Left Hero Column: Value Proposition & Dual Pathways */}
            <div>
              {/* Identity & Status Pill */}
              <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="badge badge-emerald">
                  <span className="live-pulse" style={{ marginRight: '4px' }}></span> Available for Q1/Q2 Projects
                </span>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Favour Afolayan
                </span>
              </div>

              {/* Master Headline (Section 6 & 8) */}
              <h1 style={{ marginBottom: 'var(--space-5)', color: 'var(--text-primary)' }}>
                I build digital systems that make businesses easier to run and easier to grow.
              </h1>

              {/* Supporting Copy (Section 6, 8, 9) */}
              <p className="text-lead" style={{ marginBottom: 'var(--space-6)' }}>
                Technical Solutions Engineer bridging commercial strategy and production software. Delivering bespoke <strong>Custom Websites</strong>, <strong>Workflow Automations</strong>, <strong>Backend Systems</strong>, and <strong>Internal Business Tools</strong>.
              </p>

              {/* Primary & Secondary CTAs (Section 6 & 9) */}
              <div className="flex items-center gap-4" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight size={18} />}
                  onClick={() => onNavigate('/contact')}
                  trackingEvent="cta_click"
                  trackingData={{ location: 'hero_primary' }}
                >
                  Start a Project
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => onNavigate('/work')}
                  trackingEvent="cta_click"
                  trackingData={{ location: 'hero_secondary' }}
                >
                  View My Work
                </Button>
              </div>

              {/* Capability Anchor Pills */}
              <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginRight: 'var(--space-2)' }}>
                  Core Focus:
                </span>
                {['Custom Websites', 'AI Automations', 'Backend & APIs', 'Business Tools'].map((pill) => (
                  <span
                    key={pill}
                    className="badge"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-medium)', fontSize: '0.75rem' }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Hero Column: Hero Visual Composition (Section 7: Person + Systems + Business) */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  backgroundColor: 'var(--bg-contrast)',
                  borderRadius: 'var(--radius-xl)',
                  border: '1px solid var(--border-contrast)',
                  padding: 'var(--space-6)',
                  color: '#F8FAFC',
                  boxShadow: 'var(--shadow-xl)'
                }}
              >
                {/* Terminal Header */}
                <div className="flex items-center justify-between" style={{ paddingBottom: 'var(--space-3)', borderBottom: '1px solid #334155', marginBottom: 'var(--space-4)' }}>
                  <div className="flex items-center gap-2">
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#EF4444', display: 'inline-block' }}></span>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#F59E0B', display: 'inline-block' }}></span>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }}></span>
                    <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#94A3B8', marginLeft: 'var(--space-2)' }}>
                      buildwithafolayan.sys // telemetry
                    </span>
                  </div>
                  <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
                    LIVE SYSTEM HEALTH: 100%
                  </span>
                </div>

                {/* Simulated Live System Architecture Telemetry */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div style={{ padding: 'var(--space-3)', backgroundColor: '#1E293B', borderRadius: 'var(--radius-md)', border: '1px solid #334155' }}>
                    <div className="flex items-center justify-between" style={{ marginBottom: '0.25rem' }}>
                      <span style={{ fontSize: 'var(--text-xs)', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        INGRESS: Webhook Broker
                      </span>
                      <span style={{ fontSize: '0.7rem', color: '#10B981', fontFamily: 'var(--font-mono)' }}>
                        sub-second latency
                      </span>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: '#CBD5E1', fontFamily: 'var(--font-mono)' }}>
                      POST /v1/events/dispatch → HMAC Validated → Redis Stream
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                    <div style={{ padding: 'var(--space-3)', backgroundColor: '#1E293B', borderRadius: 'var(--radius-md)', border: '1px solid #334155' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>AUTOMATION PIPELINE</div>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: '#F8FAFC', fontFamily: 'var(--font-mono)' }}>
                        94% Touchless
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#10B981' }}>Zod deterministic check OK</div>
                    </div>

                    <div style={{ padding: 'var(--space-3)', backgroundColor: '#1E293B', borderRadius: 'var(--radius-md)', border: '1px solid #334155' }}>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>LCP WEB PERFORMANCE</div>
                      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 800, color: '#38BDF8', fontFamily: 'var(--font-mono)' }}>
                        0.65s (100/100)
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#38BDF8' }}>Edge cache verified</div>
                    </div>
                  </div>

                  {/* Architecture Node Preview snippet */}
                  <div style={{ padding: 'var(--space-3)', backgroundColor: '#0F172A', borderRadius: 'var(--radius-md)', border: '1px solid #334155' }}>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 'var(--text-xs)', color: '#CBD5E1' }}>
                        Business Outcome Bridge: <strong>Zero Data Loss + $38k/yr Saved</strong>
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        style={{ color: '#38BDF8', padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}
                        onClick={() => onNavigate('/work/omniflow-dispatch-engine')}
                      >
                        Inspect Architecture →
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — TRUST / PROOF STRIP (Section 9 & 11)
          ========================================================================= */}
      <ProofStrip />

      {/* =========================================================================
          03 — PROBLEM SECTION: THE COST OF FRAGILE INFRASTRUCTURE (Section 9 & 12)
          ========================================================================= */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Diagnostic Assessment</span>
            <h2 className="section-title">What happens when your digital infrastructure is fragile?</h2>
            <p className="section-description">
              Businesses rarely fail from lack of ambition. They stall because operational drag, fragmented software, and slow websites silently bleed opportunities every day.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="card" style={{ borderLeft: '4px solid #EF4444' }}>
              <div className="flex items-center gap-2" style={{ color: '#EF4444', marginBottom: 'var(--space-3)' }}>
                <AlertTriangle size={20} />
                <strong style={{ fontSize: 'var(--text-base)' }}>Lost Inquiries & High Bounce</strong>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Every second of web latency cuts conversions. Cluttered journeys and slow pages cause high-intent buyers to bounce to competitors before submitting a quote.
              </p>
            </div>

            <div className="card" style={{ borderLeft: '4px solid #F59E0B' }}>
              <div className="flex items-center gap-2" style={{ color: '#D97706', marginBottom: 'var(--space-3)' }}>
                <Clock size={20} />
                <strong style={{ fontSize: 'var(--text-base)' }}>Manual Data Traps</strong>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                High-value team members spend 15–20 hours a week manually copy-pasting customer details, invoices, and dispatch orders between disconnected spreadsheets.
              </p>
            </div>

            <div className="card" style={{ borderLeft: '4px solid #6366F1' }}>
              <div className="flex items-center gap-2" style={{ color: '#4F46E5', marginBottom: 'var(--space-3)' }}>
                <Workflow size={20} />
                <strong style={{ fontSize: 'var(--text-base)' }}>Disconnected Tools & Silos</strong>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Your CRM, billing software, email notifications, and database operate in silos. Dropped webhooks and duplicate entries trigger angry customer support calls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          04 — WHAT I BUILD (Section 9 & 12)
          ========================================================================= */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="section-label">Core Capabilities</span>
              <h2 className="section-title">What I Build</h2>
              <p className="section-description">
                Four specialized technical solutions engineered to eliminate operational friction and accelerate revenue.
              </p>
            </div>
            <Button variant="secondary" onClick={() => onNavigate('/services')}>
              View Detailed Service Specs →
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} onSelect={(id) => onNavigate(`/services/${id}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          05 — FEATURED CASE STUDY (VISUALLY DOMINANT) (Section 9 & 13)
          ========================================================================= */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">Featured Operating System</span>
            <h2 className="section-title">Case Study: {featuredProject.title}</h2>
            <p className="section-description">
              A complete breakdown of how we transformed a fragile manual logistics operation into a high-throughput event-driven system with zero data loss.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-xl)',
              padding: 'var(--space-8)',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            {/* Case Study Top Grid */}
            <div className="grid grid-cols-2 gap-8" style={{ marginBottom: 'var(--space-8)' }}>
              <div>
                <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
                  <Badge variant="blue">{featuredProject.category}</Badge>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Client: {featuredProject.client} • Timeline: {featuredProject.timeline}
                  </span>
                </div>

                <h3 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-4)' }}>
                  {featuredProject.summary}
                </h3>

                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    The Core Problem:
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {featuredProject.problem.broken} {featuredProject.problem.costingClient}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent-emerald)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    What I Engineered:
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {featuredProject.solution}
                  </p>
                </div>
              </div>

              {/* Quantified Metrics Rail */}
              <div className="grid grid-cols-2 gap-4">
                {featuredProject.results.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 'var(--space-4)',
                      backgroundColor: 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {m.label}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {m.context}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Interactive Architecture Blueprint */}
            <div style={{ marginBottom: 'var(--space-8)' }}>
              <ArchitectureDiagram flow={featuredProject.architecture} />
            </div>

            {/* Case Study Call to Action */}
            <div className="flex items-center justify-between" style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                Includes Zod/HMAC verification source code, Redis stream consumer design, and client testimonial.
              </div>

              <Button
                variant="primary"
                icon={<ArrowRight size={16} />}
                onClick={() => onNavigate(`/work/${featuredProject.slug}`)}
              >
                Read the Full Case Study
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          06 — TECHNICAL DEPTH & ARCHITECTURE PRINCIPLES (Section 9 & 13)
          ========================================================================= */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Engineering Discipline</span>
            <h2 className="section-title">How I Think As An Engineer</h2>
            <p className="section-description">
              Real software engineering is about making clear trade-offs, preventing race conditions, and designing systems that require minimal ongoing maintenance.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6" style={{ marginBottom: 'var(--space-8)' }}>
            {featuredProject.technicalDecisions.map((decision, idx) => (
              <DecisionCard key={idx} decision={decision} index={idx} />
            ))}
          </div>

          <div className="flex items-center justify-between" style={{ padding: 'var(--space-4) var(--space-6)', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <strong style={{ fontSize: 'var(--text-sm)' }}>Evaluating technical talent for an engineering or systems role?</strong>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                Inspect detailed API specs, database schemas, CI/CD pipelines, and GitHub code repositories.
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => onNavigate('/engineering')}>
              Explore Engineering Pathway →
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          07 — SELECTED PROJECTS GRID (Section 9 & 13)
          ========================================================================= */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="section-label">Proof Library</span>
              <h2 className="section-title">Selected Work</h2>
              <p className="section-description">
                Real production systems built for logistics, commercial commerce, financial operations, and field infrastructure.
              </p>
            </div>

            {/* Filter Tabs (Section 26 & 28) */}
            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              {['All', 'Websites', 'Automations', 'Backend Systems', 'Business Tools'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${activeCategoryFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategoryFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={(slug) => onNavigate(`/work/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          08 — PERSONAL / HUMAN SECTION (Section 9 & 14)
          ========================================================================= */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label">Behind The Work</span>
              <h2 className="section-title">Why I Build Systems</h2>
              
              <div className="flex flex-col gap-4" style={{ fontSize: 'var(--text-base)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                <p>
                  I’ve always been drawn to how complex operations function beneath the surface. Growing up around businesses, I saw how easily smart founders and hardworking teams get bogged down by broken spreadsheets, clunky software, and manual busywork.
                </p>
                <p>
                  My goal isn’t to write code for the sake of code. I combine deep technical execution with business thinking: understanding the financial stakes, identifying the exact friction points, and engineering clean, durable digital systems that run quietly and reliably.
                </p>
                <p>
                  I hold myself to high standards: clean type safety, deterministic schemas, clear communication, and zero marketing fluff.
                </p>
              </div>

              <div style={{ marginTop: 'var(--space-6)' }}>
                <Button variant="secondary" onClick={() => onNavigate('/about')}>
                  Read Full Professional Story & Timeline →
                </Button>
              </div>
            </div>

            {/* Human Credibility Card */}
            <div
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-8)',
                boxShadow: 'var(--shadow-md)'
              }}
            >
              <div className="flex items-center gap-4" style={{ marginBottom: 'var(--space-6)' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--bg-contrast)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '1.5rem',
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  FA
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-xl)' }}>Favour Afolayan</h3>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--accent-blue)', fontWeight: 600 }}>
                    Technical Solutions Engineer
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    Specializing in Web Platforms, Automation & Backend Systems
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)' }}>
                <div className="flex items-center justify-between" style={{ fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Engineering Philosophy:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Clarity &gt; Complexity</span>
                </div>
                <div className="flex items-center justify-between" style={{ fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Primary Stack:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>TypeScript, Python, PostgreSQL</span>
                </div>
                <div className="flex items-center justify-between" style={{ fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Education:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>B.Sc. Computer Science, University of Ibadan</span>
                </div>
                <div className="flex items-center justify-between" style={{ fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Accreditation:</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>AWS Solutions Architect</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          09 — TESTIMONIALS / SOCIAL PROOF (Section 9 & 14)
          ========================================================================= */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">Client Feedback & Outcomes</span>
            <h2 className="section-title">What Operators Say About Working With Me</h2>
            <p className="section-description">
              Direct feedback from business owners, COOs, and finance leaders whose operational bottlenecks were solved.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {testimonialsData.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          10 — HOW I WORK (7-STAGE PROCESS) (Section 9 & 14)
          ========================================================================= */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Execution Framework</span>
            <h2 className="section-title">How I Work</h2>
            <p className="section-description">
              A structured, low-risk process designed to give you complete visibility from initial diagnosis to production handover.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {workStages.map((stage) => (
              <div
                key={stage.num}
                className="card"
                style={{ backgroundColor: 'var(--bg-surface)', padding: 'var(--space-5)' }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 800, color: 'var(--accent-blue)', marginBottom: 'var(--space-2)' }}>
                  STAGE {stage.num}
                </div>
                <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)' }}>{stage.name}</h4>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          11 — TECHNICAL STACK (ORGANIZED BY CAPABILITY) (Section 9 & 15)
          ========================================================================= */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Capabilities Matrix</span>
            <h2 className="section-title">Technical Stack & Infrastructure</h2>
            <p className="section-description">
              Organized around what each technology accomplishes for your business—not a random logo cemetery.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {stackData.map((category) => (
              <div key={category.name} className="card" style={{ padding: 'var(--space-6)' }}>
                <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)', color: 'var(--text-primary)' }}>
                  {category.name}
                </h4>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>
                  {category.description}
                </p>

                <div className="flex flex-col gap-3">
                  {category.items.map((tech) => (
                    <div key={tech.name} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 'var(--space-2)' }}>
                      <div className="flex items-center justify-between">
                        <span style={{ fontWeight: 700, fontSize: 'var(--text-xs)', color: 'var(--text-primary)' }}>
                          {tech.name}
                        </span>
                        <span className={`badge ${tech.level === 'Primary' ? 'badge-blue' : ''}`} style={{ fontSize: '0.65rem' }}>
                          {tech.level}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {tech.useCase}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          12 — INSIGHTS & ARTICLES (Section 9 & 15)
          ========================================================================= */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group flex items-center justify-between" style={{ flexWrap: 'wrap', gap: 'var(--space-4)' }}>
            <div>
              <span className="section-label">Publishing & Systems Thinking</span>
              <h2 className="section-title">Latest Insights</h2>
              <p className="section-description">
                In-depth articles detailing system design patterns, automation recipes, and performance optimization lessons.
              </p>
            </div>

            <Button variant="secondary" onClick={() => onNavigate('/insights')}>
              View All Articles →
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {insightsData.slice(0, 3).map((article) => (
              <InsightCard key={article.slug} article={article} onSelect={(slug) => onNavigate(`/insights/${slug}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          13 — FINAL DOMINANT CTA (Section 9, 13, 16)
          ========================================================================= */}
      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
