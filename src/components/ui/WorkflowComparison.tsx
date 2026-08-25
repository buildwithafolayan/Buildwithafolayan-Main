import React, { useState } from 'react';
import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface WorkflowStep {
  title: string;
  detail: string;
}

interface WorkflowComparisonProps {
  beforeTitle?: string;
  afterTitle?: string;
  beforeSteps: WorkflowStep[];
  afterSteps: WorkflowStep[];
  impactMetric: string;
}

export const WorkflowComparison: React.FC<WorkflowComparisonProps> = ({
  beforeTitle = 'Before: Manual / Fragmented Process',
  afterTitle = 'After: Engineered Automated System',
  beforeSteps,
  afterSteps,
  impactMetric
}) => {
  const [activeTab, setActiveTab] = useState<'both' | 'before' | 'after'>('both');

  return (
    <div className="card" style={{ padding: 'var(--space-6)' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div>
          <span className="section-label" style={{ marginBottom: '0.2rem' }}>Workflow Transformation</span>
          <h4 style={{ fontSize: 'var(--text-lg)' }}>From Operational Drag to Automated Flow</h4>
        </div>

        <div className="badge badge-emerald" style={{ fontSize: 'var(--text-xs)', padding: '0.4rem 0.8rem' }}>
          Impact: {impactMetric}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Before Column */}
        {(activeTab === 'both' || activeTab === 'before') && (
          <div
            style={{
              padding: 'var(--space-5)',
              backgroundColor: 'rgba(239, 68, 68, 0.04)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)', color: 'var(--accent-red)' }}>
              <XCircle size={18} />
              <strong style={{ fontSize: 'var(--text-sm)' }}>{beforeTitle}</strong>
            </div>

            <div className="flex flex-col gap-3">
              {beforeSteps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--accent-red)', fontWeight: 700 }}>0{idx + 1}.</span>
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{step.title}: </span>
                    <span style={{ color: 'var(--text-secondary)' }}>{step.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* After Column */}
        {(activeTab === 'both' || activeTab === 'after') && (
          <div
            style={{
              padding: 'var(--space-5)',
              backgroundColor: 'rgba(5, 150, 105, 0.04)',
              border: '1px solid rgba(5, 150, 105, 0.25)',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-4)', color: 'var(--accent-emerald)' }}>
              <CheckCircle2 size={18} />
              <strong style={{ fontSize: 'var(--text-sm)' }}>{afterTitle}</strong>
            </div>

            <div className="flex flex-col gap-3">
              {afterSteps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  <span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>0{idx + 1}.</span>
                  <div>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{step.title}: </span>
                    <span style={{ color: 'var(--text-secondary)' }}>{step.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
