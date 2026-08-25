import React from 'react';
import { Mail, ArrowUpRight, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: 'var(--space-16)',
        paddingBottom: 'var(--space-12)'
      }}
    >
      <div className="container">
        <div className="grid grid-cols-4 gap-8" style={{ marginBottom: 'var(--space-12)' }}>
          {/* Col 1: Identity & Positioning */}
          <div style={{ gridColumn: 'span 1' }}>
            <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                FA
              </div>
              <strong style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
                BuildWithAfolayan
              </strong>
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
              Favour Afolayan • Technical Solutions Engineer. Architecting robust custom websites, automated pipelines, backend systems, and internal operational tooling.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/buildwithafolayan"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                style={{ color: 'var(--text-secondary)' }}
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com/in/favourafolayan"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                style={{ color: 'var(--text-secondary)' }}
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="mailto:admin@buildwithafolayan.com"
                aria-label="Email"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Pathways */}
          <div>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>
              Explore Platform
            </div>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <li>
                <button type="button" onClick={() => onNavigate('/work')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Selected Work
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/services')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  What I Build
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/engineering')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Engineering Pathway
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/about')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  About Me
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/insights')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Insights & Articles
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Core Capabilities */}
          <div>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>
              Core Capabilities
            </div>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <li>
                <button type="button" onClick={() => onNavigate('/services/custom-websites')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Custom Web Platforms
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/services/automations')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Workflow Automation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/services/backend-systems')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Backend & API Systems
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('/services/business-tools')} style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
                  Internal Operations Tools
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: For Hiring & Inquiries */}
          <div>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>
              Hiring & Inquiries
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>
              Available for technical solutions engagements, architecture advisory, and selective engineering roles.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/resume')}
                style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent-blue)', fontSize: 'var(--text-xs)', fontWeight: 700, cursor: 'pointer', textAlign: 'left' }}
                className="flex items-center gap-1"
              >
                View Professional Resume / CV <ArrowUpRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-primary)', fontSize: 'var(--text-xs)', fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}
              >
                Direct Project Inquiry →
              </button>
            </div>
          </div>
        </div>

        {/* Section 34: Final Memorable Human Line */}
        <div
          style={{
            paddingTop: 'var(--space-8)',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-4)'
          }}
        >
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
            "Good software is invisible. It simply makes the work easier and the business stronger."
          </div>

          <div className="flex items-center gap-6" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            <span>© {new Date().getFullYear()} BuildWithAfolayan</span>
            <button type="button" onClick={() => onNavigate('/privacy')} style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer' }}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onNavigate('/terms')} style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', cursor: 'pointer' }}>
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
