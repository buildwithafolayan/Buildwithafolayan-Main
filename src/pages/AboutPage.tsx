import React, { useEffect } from 'react';
import { experienceData } from '../data/experience';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { FinalCTA } from '../components/layout/FinalCTA';
import { updatePageSEO } from '../utils/seo';
import {
  GraduationCap,
  Briefcase,
  Award,
  CheckCircle2,
  Terminal,
  Heart,
  ArrowRight,
  Code
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    updatePageSEO(
      'About Me — Professional Story & Values | BuildWithAfolayan',
      'The background, engineering philosophy, and standards behind Favour Afolayan and BuildWithAfolayan.',
      '/about'
    );
  }, []);

  return (
    <div className="about-page animate-fade-in">
      {/* Hero */}
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="grid grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label">The Person Behind The Systems</span>
              <h1 style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', marginBottom: 'var(--space-4)' }}>
                I build software that turns chaotic operations into quiet clarity.
              </h1>
              <p className="text-lead" style={{ marginBottom: 'var(--space-6)' }}>
                My name is <strong>Favour Afolayan</strong>. I am a Technical Solutions Engineer, systems builder, and software craftsman based at the intersection of business strategy and deep technical execution.
              </p>
              <div className="flex items-center gap-4">
                <Button
                  variant="primary"
                  icon={<ArrowRight size={16} />}
                  onClick={() => onNavigate('/contact')}
                >
                  Start a Conversation
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => onNavigate('/resume')}
                >
                  View Full CV / Resume
                </Button>
              </div>
            </div>

            {/* Visual Portrait & Core Anchors */}
            <div
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-8)',
                boxShadow: 'var(--shadow-lg)'
              }}
            >
              <div className="flex items-center gap-4" style={{ marginBottom: 'var(--space-6)' }}>
                <div
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--bg-contrast)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '1.75rem',
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  FA
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.2rem' }}>Favour Afolayan</h3>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--accent-blue)', fontWeight: 600 }}>
                    Technical Solutions Engineer
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    Founder, BuildWithAfolayan
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-4)' }}>
                <p style={{ marginBottom: 'var(--space-3)' }}>
                  <strong>What drives me:</strong> Taking broken, manual business processes and replacing them with elegant, fast, and durable software architectures that run flawlessly 24/7.
                </p>
                <p style={{ margin: 0 }}>
                  <strong>How I work:</strong> No inflated agency jargon. No unnecessary complexity. Just clean code, clear communication, and measurable outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Human Origin & Philosophy (Section 13 & 20) */}
      <section className="section section-subtle section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">My Approach</span>
            <h2 className="section-title">How I Approach Systems & Code</h2>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ color: 'var(--accent-blue)', marginBottom: 'var(--space-3)' }}>
                <Terminal size={24} />
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>1. What Attracted Me to Systems</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                I discovered early on that the difference between a stressed business and a thriving one is rarely effort—it is the quality of their underlying infrastructure. When software connects properly, everyone can do their best work without friction.
              </p>
            </div>

            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ color: 'var(--accent-emerald)', marginBottom: 'var(--space-3)' }}>
                <Briefcase size={24} />
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>2. Combining Tech & Business</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Writing code without understanding the business model is like building a bridge to nowhere. Every architectural decision I make is tied directly to customer acquisition, operational cost savings, or data integrity.
              </p>
            </div>

            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div style={{ color: 'var(--accent-amber)', marginBottom: 'var(--space-3)' }}>
                <Award size={24} />
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>3. Standards I Hold Myself To</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                I treat every client’s business as if it were my own. That means strict type safety, defensive error handling, clear documentation, and zero fabricated claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concise Timeline (Section 20) */}
      <section className="section section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Professional Evolution</span>
            <h2 className="section-title">Career & Educational Timeline</h2>
            <p className="section-description">
              A track record of engineering rigor, distributed systems experience, and professional cloud accreditations.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {experienceData.map((item, idx) => (
              <div key={idx} className="card" style={{ padding: 'var(--space-6)', borderLeft: '4px solid var(--accent-blue)' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-blue">{item.period}</span>
                    <strong style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
                      {item.role}
                    </strong>
                  </div>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {item.organization}
                  </span>
                </div>

                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-3)' }}>
                  {item.description}
                </p>

                <div className="flex flex-col gap-2">
                  {item.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '2px' }} />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {item.technologies && (
                  <div className="flex items-center gap-1" style={{ flexWrap: 'wrap', marginTop: 'var(--space-4)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--border-subtle)' }}>
                    {item.technologies.map((t) => (
                      <span key={t} className="badge" style={{ fontSize: '0.7rem' }}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
