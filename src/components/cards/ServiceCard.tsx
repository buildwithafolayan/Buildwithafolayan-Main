import React from 'react';
import { ServiceItem } from '../../types';
import { Badge } from '../ui/Badge';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect?: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect }) => {
  const handleClick = () => {
    if (onSelect) {
      onSelect(service.id);
    } else {
      window.location.hash = `#/services/${service.id}`;
    }
  };

  return (
    <div
      className="card card-interactive"
      onClick={handleClick}
      style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}
    >
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-3)' }}>
          <Badge variant="blue">{service.category}</Badge>
          <Layers size={18} style={{ color: 'var(--text-muted)' }} />
        </div>

        <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>{service.title}</h3>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
          {service.tagline}
        </p>

        {/* Deliverables snippet */}
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }}>
            Core Deliverables:
          </div>
          <div className="flex flex-col gap-2">
            {service.deliverables.slice(0, 3).map((d, i) => (
              <div key={i} className="flex items-start gap-2" style={{ fontSize: 'var(--text-xs)' }}>
                <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ color: 'var(--text-secondary)' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between"
        style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}
      >
        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }} className="flex items-center gap-1">
          Explore Service Details <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );
};
