import React, { useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { updatePageSEO } from '../utils/seo';
import {
  FileQuestion,
  Home,
  Briefcase,
  BookOpen,
  ArrowRight,
  Search,
  Compass,
  Cpu
} from 'lucide-react';

export interface NotFoundPageProps {
  onNavigate: (path: string) => void;
  resourceType?: 'project' | 'article' | 'service' | 'page';
  requestedSlug?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigate,
  resourceType = 'page',
  requestedSlug
}) => {
  const getResourceTitle = () => {
    switch (resourceType) {
      case 'project':
        return 'Case Study Not Found';
      case 'article':
        return 'Insight Article Not Found';
      case 'service':
        return 'Service Capability Not Found';
      default:
        return 'Page Not Found';
    }
  };

  const getResourceDescription = () => {
    if (requestedSlug) {
      return `The requested resource "${requestedSlug}" does not exist in our production registry or may have moved.`;
    }
    return 'The link you followed does not point to an active route on BuildWithAfolayan.com.';
  };

  useEffect(() => {
    updatePageSEO({
      title: `404: ${getResourceTitle()}`,
      description: getResourceDescription(),
      canonicalPath: '/404',
      noindex: true
    });
  }, [resourceType, requestedSlug]);

  return (
    <div className="not-found-page animate-fade-in" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center' }}>
      <section className="section" style={{ width: '100%', padding: 'var(--space-12) 0' }}>
        <div className="container-narrow text-center">
          {/* Badge & Diagnostic Header */}
          <div className="flex items-center justify-center gap-2" style={{ marginBottom: 'var(--space-4)' }}>
            <Badge variant="amber" icon={<FileQuestion size={14} />}>
              HTTP 404 • Resource Not Found
            </Badge>
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: 'var(--space-3)', lineHeight: 1.15 }}>
            {getResourceTitle()}
          </h1>

          <p className="text-lead" style={{ maxWidth: '620px', margin: '0 auto var(--space-8)' }}>
            {getResourceDescription()}
          </p>

          {/* Primary Recovery CTAs */}
          <div className="flex items-center justify-center gap-4" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-10)' }}>
            <Button
              variant="primary"
              size="lg"
              icon={<Home size={18} />}
              iconPosition="left"
              onClick={() => onNavigate('/')}
            >
              Return Home
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={<Briefcase size={18} />}
              iconPosition="left"
              onClick={() => onNavigate('/work')}
            >
              Explore Selected Work
            </Button>
          </div>

          {/* Quick Route Directory Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-4)',
              textAlign: 'left',
              marginTop: 'var(--space-8)'
            }}
          >
            <div
              className="card"
              style={{
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                backgroundColor: 'var(--bg-surface)'
              }}
              onClick={() => onNavigate('/work')}
            >
              <div className="flex items-center gap-2" style={{ color: 'var(--accent-blue)', marginBottom: 'var(--space-2)' }}>
                <Briefcase size={18} />
                <strong style={{ fontSize: 'var(--text-sm)' }}>Case Studies</strong>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0 }}>
                High-throughput architectures and client case studies with measured ROI.
              </p>
            </div>

            <div
              className="card"
              style={{
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                backgroundColor: 'var(--bg-surface)'
              }}
              onClick={() => onNavigate('/insights')}
            >
              <div className="flex items-center gap-2" style={{ color: 'var(--accent-emerald)', marginBottom: 'var(--space-2)' }}>
                <BookOpen size={18} />
                <strong style={{ fontSize: 'var(--text-sm)' }}>Technical Insights</strong>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0 }}>
                Deep-dives on distributed systems, database scaling, and edge workflows.
              </p>
            </div>

            <div
              className="card"
              style={{
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                backgroundColor: 'var(--bg-surface)'
              }}
              onClick={() => onNavigate('/engineering')}
            >
              <div className="flex items-center gap-2" style={{ color: '#A855F7', marginBottom: 'var(--space-2)' }}>
                <Cpu size={18} />
                <strong style={{ fontSize: 'var(--text-sm)' }}>Engineering Standards</strong>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0 }}>
                Production philosophy, architectural patterns, and verified tech stack.
              </p>
            </div>

            <div
              className="card"
              style={{
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
                backgroundColor: 'var(--bg-surface)'
              }}
              onClick={() => onNavigate('/contact')}
            >
              <div className="flex items-center gap-2" style={{ color: 'var(--accent-amber)', marginBottom: 'var(--space-2)' }}>
                <Compass size={18} />
                <strong style={{ fontSize: 'var(--text-sm)' }}>Start a Project</strong>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0 }}>
                Consult on custom websites, AI automations, and backend infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
