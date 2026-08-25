import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight, Code2, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onNavigate: (path: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onNavigate }) => {
  return (
    <section className="section section-contrast" style={{ overflow: 'hidden', position: 'relative' }}>
      <div className="container text-center">
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <div className="section-label section-label-emerald" style={{ justifyContent: 'center' }}>
            Next Strategic Step
          </div>

          <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-4)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Have a system that should work better than it does?
          </h2>

          <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', lineHeight: 1.6, marginBottom: 'var(--space-8)' }}>
            Let’s talk about what is breaking, slowing your team down, or costing you opportunities. We'll identify the bottleneck, map the architecture, and ship a production-ready solution.
          </p>

          <div className="flex items-center justify-center gap-4" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-10)' }}>
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
              onClick={() => onNavigate('/contact')}
              trackingEvent="cta_click"
              trackingData={{ location: 'final_cta_primary' }}
            >
              Start a Project
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('/work')}
              style={{ backgroundColor: 'transparent', color: '#F8FAFC', borderColor: '#475569' }}
              trackingEvent="cta_click"
              trackingData={{ location: 'final_cta_secondary' }}
            >
              View My Work
            </Button>
          </div>

          {/* Hiring pathway card (Section 11, 18, 33) */}
          <div
            style={{
              padding: 'var(--space-4) var(--space-6)',
              backgroundColor: 'rgba(30, 41, 59, 0.7)',
              border: '1px solid #334155',
              borderRadius: 'var(--radius-lg)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
              textAlign: 'left',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                FOR ENGINEERING MANAGERS & HIRING TEAMS
              </div>
              <div style={{ fontSize: 'var(--text-sm)', color: '#CBD5E1', marginTop: '0.1rem' }}>
                Looking for an engineer who bridges business requirements and reliable technical execution?
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              icon={<Code2 size={14} />}
              onClick={() => onNavigate('/engineering')}
              style={{ color: '#F8FAFC', borderColor: '#475569', backgroundColor: '#0F172A' }}
            >
              View Engineering Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
