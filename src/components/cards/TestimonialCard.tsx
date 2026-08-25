import React from 'react';
import { SocialProofItem } from '../../types';
import { Quote, CheckCircle2 } from 'lucide-react';

interface TestimonialCardProps {
  item: SocialProofItem;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ item }) => {
  const getBadgeLabel = () => {
    switch (item.claimType) {
      case 'measured':
        return 'Measured Outcome';
      case 'client-reported':
        return 'Client Feedback';
      case 'demonstrated':
        return 'Demonstrated Result';
      default:
        return 'Project Outcome';
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-4)' }}>
          <Quote size={24} style={{ color: 'var(--accent-blue)', opacity: 0.6 }} />
          <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
            <CheckCircle2 size={11} /> {getBadgeLabel()}
          </span>
        </div>

        <blockquote style={{ margin: 0, fontSize: 'var(--text-sm)', lineHeight: 1.6, color: 'var(--text-primary)', fontStyle: 'italic', marginBottom: 'var(--space-4)' }}>
          "{item.quote}"
        </blockquote>
      </div>

      <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
          {item.author}
        </div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
          {item.title}, <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.company}</span>
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--accent-emerald)', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
          → {item.projectOutcome}
        </div>
      </div>
    </div>
  );
};
