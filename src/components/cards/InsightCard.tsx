import React from 'react';
import { InsightArticle } from '../../types';
import { primaryAuthor } from '../../data/author';
import { Badge } from '../ui/Badge';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';

interface InsightCardProps {
  article: InsightArticle;
  onSelect?: (slug: string) => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ article, onSelect }) => {
  const handleClick = () => {
    if (onSelect) {
      onSelect(article.slug);
    } else {
      window.location.hash = `#/insights/${article.slug}`;
    }
  };

  return (
    <article
      className="card card-interactive"
      onClick={handleClick}
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}
    >
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div className="flex items-center gap-1.5" style={{ flexWrap: 'wrap' }}>
            <Badge variant="blue">{article.category}</Badge>
            {article.primaryTopic && article.primaryTopic !== article.category && (
              <Badge variant="neutral">{article.primaryTopic}</Badge>
            )}
          </div>
          <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            <Clock size={12} /> {article.readTime}
          </span>
        </div>

        <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)', lineHeight: 1.3 }}>
          {article.title}
        </h3>
        
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>
          {article.summary}
        </p>

        {article.keywords && article.keywords.length > 0 && (
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
            {article.keywords.slice(0, 3).map((kw, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.68rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                  backgroundColor: 'var(--bg-subtle)',
                  padding: '0.15rem 0.4rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                #{kw.split(' ')[0]}
              </span>
            ))}
          </div>
        )}
      </div>

      <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
          <div className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-primary)', fontWeight: 600 }}>
            <span>{article.author?.name || primaryAuthor.name}</span>
            <ShieldCheck size={13} color="var(--accent-emerald)" />
          </div>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{article.date}</span>
        </div>

        <div className="flex items-center justify-between">
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }} className="flex items-center gap-1">
            Read Breakdown <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
};
