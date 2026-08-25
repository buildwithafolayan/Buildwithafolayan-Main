import React from 'react';
import { ShieldCheck, Cpu, Zap, Activity } from 'lucide-react';

export const ProofStrip: React.FC = () => {
  const proofs = [
    {
      icon: <Activity size={18} style={{ color: 'var(--accent-blue)' }} />,
      number: '15+',
      label: 'Production Systems Shipped',
      detail: 'Logistics, Commerce & Fintech'
    },
    {
      icon: <Zap size={18} style={{ color: 'var(--accent-emerald)' }} />,
      number: '< 850ms',
      label: 'Median Pipeline Latency',
      detail: 'Sub-second event execution'
    },
    {
      icon: <Cpu size={18} style={{ color: 'var(--accent-amber)' }} />,
      number: '99.98%',
      label: 'Webhook Ingestion Reliability',
      detail: 'Zero lost data guarantee'
    },
    {
      icon: <ShieldCheck size={18} style={{ color: 'var(--accent-blue)' }} />,
      number: '100%',
      label: 'Production-Tested Architecture',
      detail: 'TypeScript, Python & PostgreSQL'
    }
  ];

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: 'var(--space-6) 0'
      }}
    >
      <div className="container">
        <div className="grid grid-cols-4 gap-6">
          {proofs.map((p, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3"
              style={{
                paddingRight: 'var(--space-4)',
                borderRight: idx < proofs.length - 1 ? '1px solid var(--border-subtle)' : 'none'
              }}
            >
              <div style={{ marginTop: '2px', flexShrink: 0 }}>{p.icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                  {p.number}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                  {p.label}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {p.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .grid-cols-4 > div {
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-bottom: var(--space-4);
          }
          .grid-cols-4 > div:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
        }
      `}</style>
    </div>
  );
};
