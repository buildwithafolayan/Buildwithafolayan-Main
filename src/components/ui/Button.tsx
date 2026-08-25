import React from 'react';
import { trackEvent, AnalyticsEventType } from '../../utils/analytics';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  trackingEvent?: AnalyticsEventType;
  trackingData?: Record<string, any>;
  asLink?: boolean;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  trackingEvent,
  trackingData,
  asLink = false,
  href,
  onClick,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (trackingEvent) {
      trackEvent(trackingEvent, trackingData);
    }
    if (onClick) {
      (onClick as any)(e);
    }
  };

  const classes = `btn btn-${variant} ${size !== 'md' ? `btn-${size}` : ''} ${className}`;

  if (asLink && href) {
    return (
      <a href={href} className={classes} onClick={handleClick as any}>
        {icon && iconPosition === 'left' && <span className="btn-icon">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'right' && <span className="btn-icon">{icon}</span>}
      </a>
    );
  }

  return (
    <button className={classes} onClick={handleClick} {...props}>
      {icon && iconPosition === 'left' && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="btn-icon">{icon}</span>}
    </button>
  );
};
