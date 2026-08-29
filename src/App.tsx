import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { EngineeringPage } from './pages/EngineeringPage';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getProjectBySlug } from './data/projects';
import { getInsightBySlug } from './data/insights';
import { getServiceById } from './data/services';
import { trackEvent } from './utils/analytics';

// Normalize path (handle legacy hashes and trailing slashes)
function getInitialPath(): string {
  if (typeof window === 'undefined') return '/';
  
  // Backward compatibility: If hash routing was used (e.g. /#/work), upgrade to real route
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const cleanPath = window.location.hash.replace(/^#/, '');
    window.history.replaceState(null, '', cleanPath);
    return cleanPath;
  }
  
  const path = window.location.pathname;
  return path || '/';
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);

  const navigateTo = useCallback((path: string) => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }
      setCurrentPath(path);
      trackEvent('page_view', { path });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    // Listen for browser forward/back navigation
    const handlePopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
      trackEvent('page_view', { path });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderRoute = () => {
    const path = currentPath.replace(/\/$/, '') || '/';

    // 1. Root Homepage
    if (path === '/') {
      return <HomePage onNavigate={navigateTo} />;
    }

    // 2. Case Studies (P2 Evidence Set & Slugs)
    if (path.startsWith('/work/')) {
      const slug = path.replace('/work/', '');
      const project = getProjectBySlug(slug);
      if (!project) {
        return <NotFoundPage onNavigate={navigateTo} resourceType="project" requestedSlug={slug} />;
      }
      return <CaseStudyDetailPage slug={project.slug} onNavigate={navigateTo} />;
    }

    if (path === '/work') {
      return <WorkPage onNavigate={navigateTo} />;
    }

    // 3. Services (Canonical Routes & Aliases)
    if (path.startsWith('/services/')) {
      const id = path.replace('/services/', '');
      const service = getServiceById(id);
      if (!service) {
        return <NotFoundPage onNavigate={navigateTo} resourceType="service" requestedSlug={id} />;
      }
      return <ServiceDetailPage serviceId={service.id} onNavigate={navigateTo} />;
    }

    if (path === '/services') {
      return <ServicesPage onNavigate={navigateTo} />;
    }

    // 4. Engineering & Technical Architecture
    if (path === '/engineering') {
      return <EngineeringPage onNavigate={navigateTo} />;
    }

    // 5. About & Background
    if (path === '/about') {
      return <AboutPage onNavigate={navigateTo} />;
    }

    // 6. Insights & Engineering Articles
    if (path.startsWith('/insights/')) {
      const slug = path.replace('/insights/', '');
      const article = getInsightBySlug(slug);
      if (!article) {
        return <NotFoundPage onNavigate={navigateTo} resourceType="article" requestedSlug={slug} />;
      }
      return <InsightDetailPage slug={article.slug} onNavigate={navigateTo} />;
    }

    if (path === '/insights') {
      return <InsightsPage onNavigate={navigateTo} />;
    }

    // 7. Resume & Professional CV
    if (path === '/resume') {
      return <ResumePage onNavigate={navigateTo} />;
    }

    // 8. Contact & Intake
    if (path === '/contact') {
      return <ContactPage onNavigate={navigateTo} />;
    }

    // 9. Legal & Terms
    if (path === '/privacy') {
      return <PrivacyPage />;
    }

    if (path === '/terms') {
      return <TermsPage />;
    }

    // 10. Strict 404 for any other unrecognized route
    return <NotFoundPage onNavigate={navigateTo} />;
  };

  return (
    <ThemeProvider>
      <div className="app-container">
        <Navbar currentPath={currentPath} onNavigate={navigateTo} />
        <main>{renderRoute()}</main>
        <Footer onNavigate={navigateTo} />
      </div>
    </ThemeProvider>
  );
}

export default App;
