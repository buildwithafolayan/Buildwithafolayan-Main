import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';
import { Sun, Moon, Menu, X, Terminal, ArrowRight } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Work', path: '/work' },
    { label: 'Services', path: '/services' },
    { label: 'Engineering', path: '/engineering' },
    { label: 'About', path: '/about' },
    { label: 'Insights', path: '/insights' },
    { label: 'Contact', path: '/contact' }
  ];

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(250, 250, 249, 0.92)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-subtle)',
        transition: 'background-color var(--transition-normal)'
      }}
      className="nav-header"
    >
      <div
        className="container flex items-center justify-between"
        style={{ height: 'var(--header-height)' }}
      >
        {/* Brand Logo & Professional Tagline */}
        <div
          className="flex items-center gap-3"
          style={{ cursor: 'pointer' }}
          onClick={() => handleNav('/')}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-contrast)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1rem',
              fontFamily: 'var(--font-mono)'
            }}
          >
            FA
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 'var(--text-base)', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              BuildWithAfolayan
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              Favour Afolayan • Solutions Engineer
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="flex items-center gap-6" style={{ display: 'flex' }} id="desktop-nav">
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => handleNav(link.path)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '0.4rem 0.75rem',
                    fontSize: 'var(--text-sm)',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
              style={{
                background: 'transparent',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-full)',
                padding: '0.45rem',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Standout Primary CTA (Section 18 & 24) */}
            <Button
              variant="primary"
              size="sm"
              icon={<ArrowRight size={14} />}
              onClick={() => handleNav('/contact')}
              trackingEvent="cta_click"
              trackingData={{ location: 'navbar' }}
            >
              Start a Project
            </Button>
          </div>
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="mobile-only-controls" style={{ display: 'none' }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
              padding: '0.4rem',
              marginRight: 'var(--space-2)',
              cursor: 'pointer',
              color: 'var(--text-secondary)'
            }}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open menu"
            style={{
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.45rem',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: 'var(--space-4) var(--space-6)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-3)'
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => handleNav(link.path)}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'left',
                padding: 'var(--space-2) 0',
                fontSize: 'var(--text-base)',
                fontWeight: currentPath === link.path ? 700 : 500,
                color: currentPath === link.path ? 'var(--accent-blue)' : 'var(--text-primary)',
                cursor: 'pointer'
              }}
            >
              {link.label}
            </button>
          ))}
          <div style={{ paddingTop: 'var(--space-2)' }}>
            <Button
              variant="primary"
              style={{ width: '100%' }}
              onClick={() => handleNav('/contact')}
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          #desktop-nav { display: none !important; }
          .mobile-only-controls { display: flex !important; align-items: center; }
        }
      `}</style>
    </header>
  );
};
