import React from 'react';
import { TechnicalDecision } from '../../types';

interface DecisionCardProps {
  decision: TechnicalDecision;
  index?: number;
  className?: string;
}

export const DecisionCard: React.FC<DecisionCardProps> = ({
  decision,
  index,
  className = ''
}) => {
  return (
    <div className={`decision-card ${className}`}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
        <span className="badge badge-blue">
          {index !== undefined ? `Engineering Decision #0${index + 1}` : 'Architecture Tradeoff'}
        </span>
      </div>
      <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-3)' }}>
        {decision.problem}
      </h4>
      
      <div className="decision-grid">
        <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
          <div className="decision-step-label">Selected Solution</div>
          <div className="decision-step-val" style={{ fontWeight: 600 }}>{decision.decision}</div>
        </div>

        <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}>
          <div className="decision-step-label">Evaluated Trade-Off</div>
          <div className="decision-step-val" style={{ color: 'var(--text-muted)' }}>{decision.tradeoff}</div>
        </div>

        <div style={{ padding: 'var(--space-3)', backgroundColor: 'var(--accent-emerald-subtle)', borderRadius: 'var(--radius-sm)' }}>
          <div className="decision-step-label" style={{ color: 'var(--accent-emerald)' }}>Production Outcome</div>
          <div className="decision-step-val" style={{ fontWeight: 600, color: 'var(--accent-emerald)' }}>{decision.outcome}</div>
        </div>
      </div>
    </div>
  );
};
