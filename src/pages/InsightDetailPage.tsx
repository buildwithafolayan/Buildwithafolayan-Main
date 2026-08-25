import React, { useEffect } from 'react';
import { insightsData } from '../data/insights';
import { projectsData } from '../data/projects';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { updatePageSEO } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Share2,
  Bookmark,
  CheckCircle2,
  Terminal,
  Code
} from 'lucide-react';

interface InsightDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({ slug, onNavigate }) => {
  const article = insightsData.find((a) => a.slug === slug) || insightsData[0];
  const relatedProject = article.relatedProjectSlug
    ? projectsData.find((p) => p.slug === article.relatedProjectSlug)
    : null;

  useEffect(() => {
    updatePageSEO({
      title: `${article.title} | BuildWithAfolayan`,
      description: article.summary,
      canonicalPath: `/insights/${article.slug}`,
      type: 'article',
      publishedTime: article.date,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        datePublished: article.date,
        author: {
          '@type': 'Person',
          name: 'Favour Afolayan',
          url: 'https://buildwithafolayan.com'
        },
        publisher: {
          '@type': 'Organization',
          name: 'BuildWithAfolayan',
          url: 'https://buildwithafolayan.com'
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://buildwithafolayan.com/insights/${article.slug}`
        }
      }
    });
  }, [article]);

  return (
    <div className="insight-detail animate-fade-in">
      <article className="section section-hero section-bordered">
        <div className="container-narrow">
          <button
            type="button"
            onClick={() => onNavigate('/insights')}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              cursor: 'pointer',
              marginBottom: 'var(--space-6)'
            }}
          >
            <ArrowLeft size={16} /> Back to Insights
          </button>

          {/* Article Header Meta */}
          <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)' }}>
            <Badge variant="blue">{article.category}</Badge>
            <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              <Clock size={12} /> {article.readTime}
            </span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>• {article.date}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginBottom: 'var(--space-6)' }}>
            {article.title}
          </h1>

          <div
            style={{
              padding: 'var(--space-4)',
              backgroundColor: 'var(--bg-subtle)',
              borderLeft: '4px solid var(--accent-blue)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: 'var(--space-8)'
            }}
          >
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 500, margin: 0, lineHeight: 1.6 }}>
              {article.summary}
            </p>
          </div>

          {/* Article Content Body */}
          <div className="article-body" style={{ fontSize: 'var(--text-base)', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <p style={{ marginBottom: 'var(--space-6)' }}>{article.content.intro}</p>

            {article.content.sections.map((section, idx) => (
              <div key={idx} style={{ marginBottom: 'var(--space-8)' }}>
                <h2 style={{ fontSize: 'var(--text-xl)', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
                  {section.heading}
                </h2>

                <p style={{ marginBottom: 'var(--space-4)' }}>{section.body}</p>

                {section.codeBlock && (
                  <div style={{ backgroundColor: '#090D16', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', border: '1px solid #1E293B', marginBottom: 'var(--space-4)', overflowX: 'auto' }}>
                    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#38BDF8', lineHeight: 1.5 }}>
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                )}

                {section.keyInsight && (
                  <div
                    style={{
                      padding: 'var(--space-3) var(--space-4)',
                      backgroundColor: 'var(--accent-emerald-subtle)',
                      borderLeft: '3px solid var(--accent-emerald)',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: 'var(--space-4)'
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                      Key Architectural Rule:
                    </span>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 600, margin: 0, marginTop: '0.15rem' }}>
                      {section.keyInsight}
                    </p>
                  </div>
                )}
              </div>
            ))}

            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', marginTop: 'var(--space-8)' }}>
              <h3 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)' }}>Summary & Operational Takeaway</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                {article.content.conclusion}
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Project Bridge (Section 17: Blog -> Related Project -> Case Study -> Contact) */}
      {relatedProject && (
        <section className="section section-subtle section-bordered">
          <div className="container-narrow">
            <div className="card" style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)' }}>
              <span className="section-label section-label-emerald">Related Production System</span>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>
                See this architecture in action: {relatedProject.title}
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                {relatedProject.summary}
              </p>
              <Button
                variant="secondary"
                size="sm"
                icon={<ArrowRight size={14} />}
                onClick={() => onNavigate(`/work/${relatedProject.slug}`)}
              >
                Inspect Case Study Proof
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Section 15 Contextual CTA: "Building something similar? Start a Conversation" */}
      <section className="section section-contrast text-center">
        <div className="container-narrow">
          <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-3)' }}>
            Building something similar for your business?
          </h2>
          <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
            Let's discuss your system requirements and build an automated, scalable solution.
          </p>
          <Button
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
            onClick={() => onNavigate('/contact')}
          >
            Start a Conversation
          </Button>
        </div>
      </section>
    </div>
  );
};
