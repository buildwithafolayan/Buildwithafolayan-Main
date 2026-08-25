import React from 'react';
import { MetricItem } from '../../types';

interface MetricCardProps {
  metric: MetricItem;
  variant?: 'emerald' | 'blue' | 'default';
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  metric,
  variant = 'default',
  className = ''
}) => {
  const valueColorClass =
    variant === 'emerald'
      ? 'metric-value-emerald'
      : variant === 'blue'
      ? 'metric-value-blue'
      : '';

  return (
    <div className={`metric-card ${className}`}>
      <div className={`metric-value ${valueColorClass}`}>{metric.value}</div>
      <div className="metric-label">{metric.label}</div>
      <div className="metric-context">{metric.context}</div>
    </div>
  );
};
