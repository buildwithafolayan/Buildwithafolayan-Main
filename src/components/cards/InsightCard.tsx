import React from 'react';
import { InsightArticle } from '../../types';
import { Badge } from '../ui/Badge';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';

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
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)' }}>
          <Badge variant="blue">{article.category}</Badge>
          <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            <Clock size={12} /> {article.readTime}
          </span>
        </div>

        <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{article.title}</h3>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
          {article.summary}
        </p>
      </div>

      <div
        className="flex items-center justify-between"
        style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}
      >
        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }} className="flex items-center gap-1">
          Read Technical Breakdown <ArrowRight size={14} />
        </span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{article.date}</span>
      </div>
    </article>
  );
};
