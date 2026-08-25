import React, { useState } from 'react';
import { Calendar, ExternalLink, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { trackEvent } from '../../utils/analytics';

interface CalendarSchedulerProps {
  calUrl?: string;
  className?: string;
  onScheduled?: (details: { date: string; time: string }) => void;
}

export const CalendarScheduler: React.FC<CalendarSchedulerProps> = ({
  calUrl = import.meta.env.VITE_CAL_COM_URL || 'https://cal.com/buildwithafolayan/discover-session',
  className = ''
}) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleOpenExternal = () => {
    trackEvent('booking_open', { provider: 'cal.com', url: calUrl });
    window.open(calUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`calendar-scheduler-container ${className}`}
      style={{
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-surface)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)'
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          padding: 'var(--space-4) var(--space-6)',
          backgroundColor: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 'var(--space-2)'
        }}
      >
        <div className="flex items-center gap-2">
          <Calendar size={18} style={{ color: 'var(--accent-blue)' }} />
          <div>
            <strong style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
              Direct Technical Discovery Session
            </strong>
            <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              30-minute scope & architecture review via Cal.com
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleOpenExternal}
            icon={<ExternalLink size={14} />}
            style={{ fontSize: 'var(--text-xs)' }}
          >
            Open in Full Window
          </Button>
        </div>
      </div>

      {/* Embedded Cal.com Frame */}
      <div style={{ position: 'relative', width: '100%', minHeight: '520px', background: 'var(--bg-subtle)' }}>
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--space-3)',
              color: 'var(--text-muted)',
              fontSize: 'var(--text-sm)',
              padding: 'var(--space-6)',
              textAlign: 'center'
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                border: '3px solid var(--border-subtle)',
                borderTopColor: 'var(--accent-blue)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}
            />
            <p style={{ margin: 0, fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)' }}>
              Connecting to Cal.com availability schedule...
            </p>
          </div>
        )}

        <iframe
          src={`${calUrl}?embed=true&theme=auto`}
          title="Schedule Discovery Call"
          width="100%"
          height="540"
          frameBorder="0"
          onLoad={() => {
            setIsLoading(false);
            trackEvent('booking_started', { provider: 'cal.com' });
          }}
          style={{
            display: 'block',
            width: '100%',
            height: '540px',
            border: 'none',
            opacity: isLoading ? 0 : 1,
            transition: 'opacity 0.2s ease-in-out'
          }}
        />
      </div>

      {/* Honest Footer Notice */}
      <div
        style={{
          padding: 'var(--space-3) var(--space-6)',
          backgroundColor: 'var(--bg-subtle)',
          borderTop: '1px solid var(--border-subtle)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 'var(--space-2)'
        }}
      >
        <span className="flex items-center gap-1">
          <Clock size={13} style={{ color: 'var(--accent-emerald)' }} /> Real-time live calendar sync
        </span>
        <span>
          Calendar invite and video conferencing details delivered automatically via Cal.com
        </span>
      </div>
    </div>
  );
};
