import React, { useEffect } from 'react';
import { getInsightBySlug } from '../data/insights';
import { getProjectBySlug } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { updatePageSEO } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Tag,
  ShieldCheck,
  UserCheck
} from 'lucide-react';

interface InsightDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({ slug, onNavigate }) => {
  const article = getInsightBySlug(slug);
  const relatedProject = article?.relatedProjectSlug
    ? getProjectBySlug(article.relatedProjectSlug)
    : null;

  useEffect(() => {
    if (!article) return;
    updatePageSEO({
      title: `${article.title} | BuildWithAfolayan`,
      description: article.summary,
      canonicalPath: `/insights/${article.slug}`,
      type: 'article',
      publishedTime: article.date,
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: article.title,
        description: article.summary,
        datePublished: article.date,
        keywords: article.keywords?.join(', '),
        author: {
          '@type': 'Person',
          name: 'Favour Afolayan',
          jobTitle: 'Technical Solutions Engineer',
          url: 'https://buildwithafolayan.com',
          sameAs: [
            'https://linkedin.com/in/favour-ayo-oluwa',
            'https://github.com/buildwithafolayan'
          ]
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

  if (!article) {
    return <NotFoundPage onNavigate={onNavigate} resourceType="article" requestedSlug={slug} />;
  }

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
          <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
            <Badge variant="blue">{article.category}</Badge>
            <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              <Clock size={12} /> {article.readTime}
            </span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>• {article.date}</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', marginBottom: 'var(--space-6)', lineHeight: 1.2 }}>
            {article.title}
          </h1>

          {/* Author Header Byline with Verified Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-4)',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--space-8)',
              gap: 'var(--space-4)',
              flexWrap: 'wrap'
            }}
          >
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-blue)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 'var(--text-sm)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                FA
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                    Favour Afolayan
                  </span>
                  <ShieldCheck size={15} color="var(--accent-emerald)" />
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  Technical Solutions Engineer & Founder • BuildWithAfolayan
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://linkedin.com/in/favour-ayo-oluwa"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                style={{
                  padding: '0.35rem 0.65rem',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-subtle)'
                }}
              >
                <LinkedinIcon size={12} /> Connect
              </a>
              <a
                href="https://github.com/buildwithafolayan"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                style={{
                  padding: '0.35rem 0.65rem',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-subtle)'
                }}
              >
                <GithubIcon size={12} /> Code
              </a>
            </div>
          </div>

          {/* Executive Summary Box */}
          <div
            style={{
              padding: 'var(--space-4) var(--space-5)',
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
                    {section.codeBlock.caption && (
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem', borderBottom: '1px solid #1E293B', paddingBottom: '0.3rem' }}>
                        {section.codeBlock.caption}
                      </div>
                    )}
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

            {/* Summary & Operational Takeaway */}
            <div style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', marginTop: 'var(--space-8)' }}>
              <h3 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)' }}>Summary & Operational Takeaway</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                {article.content.conclusion}
              </p>
            </div>

            {/* Keyword Search Topics Cloud */}
            {article.keywords && article.keywords.length > 0 && (
              <div style={{ marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 'var(--space-3)', textTransform: 'uppercase' }}>
                  <Tag size={12} /> Search Keywords & Technical Index
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {article.keywords.map((kw, kIdx) => (
                    <span
                      key={kIdx}
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.2rem 0.5rem',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Author Ownership & Attestation Box */}
            <div
              style={{
                marginTop: 'var(--space-10)',
                padding: 'var(--space-6)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-medium)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-3)' }}>
                <UserCheck size={18} color="var(--accent-blue)" />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>
                  Author Ownership & Technical Attestation
                </span>
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                {article.author?.verifiedOwnershipStatement || 'Prepared and authored by Favour Afolayan based on production system designs and client builds.'}
              </p>

              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                {article.author?.bio || 'Favour Afolayan builds high-throughput distributed systems, AI automation engines, and business-critical software architectures.'}
              </p>

              <div className="flex items-center gap-3" style={{ flexWrap: 'wrap' }}>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('/contact')}
                >
                  Consult with Favour Afolayan
                </Button>
                <a
                  href="https://linkedin.com/in/favour-ayo-oluwa"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    fontWeight: 600
                  }}
                >
                  <LinkedinIcon size={14} /> Follow on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Project Bridge */}
      {relatedProject && (
        <section className="section section-subtle section-bordered">
          <div className="container-narrow">
            <div className="card" style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)' }}>
              <span className="section-label section-label-emerald">Related Production Case Study</span>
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

      {/* Contextual CTA */}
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
