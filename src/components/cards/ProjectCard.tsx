import React from 'react';
import { CaseStudy } from '../../types';
import { Badge } from '../ui/Badge';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';

interface ProjectCardProps {
  project: CaseStudy;
  onSelect?: (slug: string) => void;
  featuredLayout?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  featuredLayout = false
}) => {
  const handleClick = () => {
    if (onSelect) {
      onSelect(project.slug);
    } else if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/work/${project.slug}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const primaryMetric = project.results.metrics[0];

  return (
    <article
      className="card card-interactive"
      onClick={handleClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        padding: featuredLayout ? 'var(--space-8)' : 'var(--space-6)',
        backgroundColor: 'var(--bg-surface)'
      }}
    >
      <div>
        {/* Card Header: Category & Timeline */}
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <div className="flex items-center gap-2">
            <Badge variant="blue">{project.category}</Badge>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {project.timeline}
            </span>
          </div>
          {project.featured && (
            <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
              Featured System
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3
          style={{
            fontSize: featuredLayout ? 'var(--text-2xl)' : 'var(--text-xl)',
            marginBottom: 'var(--space-2)',
            color: 'var(--text-primary)'
          }}
        >
          {project.title}
        </h3>

        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)', fontFamily: 'var(--font-mono)' }}>
          Client: {project.client} • {project.industry}
        </div>

        {/* Core Narrative Framework */}
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <div style={{ marginBottom: 'var(--space-2)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Problem:
            </span>{' '}
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {project.problem.broken}
            </span>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
              Solution:
            </span>{' '}
            <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {project.summary}
            </span>
          </div>
        </div>

        {/* Highlight Metric */}
        {primaryMetric && (
          <div
            style={{
              padding: 'var(--space-3) var(--space-4)',
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                {primaryMetric.label}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                {primaryMetric.context}
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--accent-emerald)' }}>
              {primaryMetric.value}
            </div>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex items-center gap-1" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
          {project.technologies.map((t) => (
            <span
              key={t}
              className="badge"
              style={{ fontSize: '0.7rem', padding: '0.15rem 0.45rem', backgroundColor: 'var(--bg-subtle)' }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action / Footer */}
      <div
        className="flex items-center justify-between"
        style={{
          paddingTop: 'var(--space-4)',
          borderTop: '1px solid var(--border-subtle)',
          marginTop: 'auto'
        }}
      >
        <span
          className="flex items-center gap-1"
          style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}
        >
          See Technical Architecture <ArrowRight size={14} />
        </span>

        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="View on GitHub"
              style={{ color: 'var(--text-muted)', transition: 'color var(--transition-fast)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <GithubIcon size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="View Live Deployment"
              style={{ color: 'var(--text-muted)', transition: 'color var(--transition-fast)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
