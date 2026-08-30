import React, { useEffect } from 'react';
import { getInsightBySlug, getRelatedInsights } from '../data/insights';
import { getProjectBySlug } from '../data/projects';
import { getServiceById } from '../data/services';
import { primaryAuthor } from '../data/author';
import { NotFoundPage } from './NotFoundPage';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';
import { updatePageSEO, generateArticleSchema, generateBreadcrumbSchema } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Tag,
  ShieldCheck,
  UserCheck,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  BookmarkCheck,
  ExternalLink,
  Compass,
  Layers
} from 'lucide-react';

interface InsightDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({ slug, onNavigate }) => {
  const article = getInsightBySlug(slug);
  
  // Resolve data-driven relationships
  const relatedProject = article?.relatedProjectSlug
    ? getProjectBySlug(article.relatedProjectSlug)
    : null;

  const relatedService = article?.relatedServiceId
    ? getServiceById(article.relatedServiceId)
    : null;

  const relatedInsights = article?.relatedInsightSlugs
    ? getRelatedInsights(article.relatedInsightSlugs)
    : [];

  useEffect(() => {
    if (!article) return;
    updatePageSEO({
      title: `${article.title} | BuildWithAfolayan`,
      description: article.summary,
      canonicalPath: `/insights/${article.slug}`,
      type: 'article',
      publishedTime: article.date,
      modifiedTime: article.dateModified,
      structuredData: [
        generateBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Engineering Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` }
        ]),
        generateArticleSchema({
          title: article.title,
          description: article.summary,
          slug: article.slug,
          date: article.date,
          dateModified: article.dateModified,
          author: article.author?.name || primaryAuthor.name,
          primaryTopic: article.primaryTopic || article.category,
          keywords: article.keywords
        })
      ]
    });
  }, [article]);

  if (!article) {
    return <NotFoundPage onNavigate={onNavigate} resourceType="article" requestedSlug={slug} />;
  }

  return (
    <div className="insight-detail animate-fade-in">
      <article className="section section-hero section-bordered">
        <div className="container-narrow">
          <a
            href="/insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/insights');
            }}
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
              textDecoration: 'none',
              cursor: 'pointer',
              marginBottom: 'var(--space-6)'
            }}
          >
            <ArrowLeft size={16} /> Back to Insights
          </a>

          {/* Article Header Meta */}
          <div className="flex items-center gap-3" style={{ marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
            <Badge variant="blue">{article.category}</Badge>
            {article.primaryTopic && article.primaryTopic !== article.category && (
              <Badge variant="neutral">{article.primaryTopic}</Badge>
            )}
            <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              <Clock size={12} /> {article.readTime}
            </span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              • {article.date}
              {article.dateModified && ` (Updated: ${article.dateModified})`}
            </span>
            {article.targetAudience && (
              <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                • <UserCheck size={12} /> Audience: {article.targetAudience}
              </span>
            )}
            {article.searchIntent && (
              <span className="flex items-center gap-1" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                • <Compass size={12} /> {article.searchIntent}
              </span>
            )}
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
            <a
              href={primaryAuthor.canonicalPath}
              className="flex items-center gap-3"
              style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(primaryAuthor.canonicalPath);
              }}
              aria-label={`View author profile for ${article.author?.name || primaryAuthor.name}`}
            >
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
                {primaryAuthor.initials}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                    {article.author?.name || primaryAuthor.name}
                  </span>
                  <ShieldCheck size={15} color="var(--accent-emerald)" />
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  {article.author?.role || primaryAuthor.headline}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={primaryAuthor.sameAs.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${primaryAuthor.name} LinkedIn Profile`}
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
                href={primaryAuthor.sameAs.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${primaryAuthor.name} GitHub Profile`}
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
              marginBottom: article.thesis ? 'var(--space-4)' : 'var(--space-8)'
            }}
          >
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 500, margin: 0, lineHeight: 1.6 }}>
              {article.summary}
            </p>
          </div>

          {/* Core Architectural Thesis (If provided) */}
          {article.thesis && (
            <div
              style={{
                padding: 'var(--space-4) var(--space-5)',
                backgroundColor: 'rgba(56, 189, 248, 0.05)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderLeft: '4px solid var(--accent-blue)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: 'var(--space-8)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: 'var(--space-1)' }}>
                <Lightbulb size={15} color="var(--accent-blue)" />
                <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>
                  Core Architectural Thesis
                </span>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 600, margin: 0, lineHeight: 1.6 }}>
                {article.thesis}
              </p>
            </div>
          )}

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

            {/* Architectural Proof & Measured Evidence (If provided) */}
            {article.evidence && article.evidence.length > 0 && (
              <div style={{ marginTop: 'var(--space-8)', padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--space-4)' }}>
                  <CheckCircle2 size={18} color="var(--accent-emerald)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, margin: 0 }}>
                    Architectural Proof & Measured Evidence
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {article.evidence.map((item, eIdx) => (
                    <div
                      key={eIdx}
                      style={{
                        padding: 'var(--space-4)',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-1)' }}>
                        <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                          {item.claim}
                        </span>
                        {item.metric && (
                          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', padding: '0.15rem 0.45rem', backgroundColor: 'var(--accent-emerald-subtle)', color: 'var(--accent-emerald)', borderRadius: 'var(--radius-sm)', fontWeight: 700 }}>
                            {item.metric}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
                        {item.basis}
                      </p>
                      {item.verificationSource && (
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 'var(--space-2)', fontFamily: 'var(--font-mono)' }}>
                          Verification: {item.verificationSource}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Operational Tradeoffs & Architecture Boundaries (If provided) */}
            {article.limitations && article.limitations.length > 0 && (
              <div
                style={{
                  marginTop: 'var(--space-8)',
                  padding: 'var(--space-6)',
                  backgroundColor: 'rgba(234, 179, 8, 0.04)',
                  border: '1px solid rgba(234, 179, 8, 0.2)',
                  borderLeft: '4px solid #EAB308',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--space-3)' }}>
                  <AlertTriangle size={18} color="#EAB308" />
                  <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#EAB308', margin: 0, fontFamily: 'var(--font-mono)' }}>
                    Operational Tradeoffs & Architecture Boundaries
                  </h3>
                </div>
                <ul style={{ margin: 0, paddingLeft: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {article.limitations.map((lim, lIdx) => (
                    <li key={lIdx} style={{ marginBottom: 'var(--space-2)' }}>
                      {lim}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Authoritative References & Primary Sources (If provided) */}
            {article.references && article.references.length > 0 && (
              <div style={{ marginTop: 'var(--space-8)', padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: 'var(--space-4)' }}>
                  <BookmarkCheck size={18} color="var(--accent-blue)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, margin: 0 }}>
                    Authoritative References & Primary Sources
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {article.references.map((ref, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        padding: 'var(--space-3) var(--space-4)',
                        backgroundColor: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: 'var(--text-sm)',
                            fontWeight: 600,
                            color: 'var(--accent-blue)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            textDecoration: 'none'
                          }}
                        >
                          {ref.title} <ExternalLink size={13} />
                        </a>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          {ref.sourceType && (
                            <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', padding: '0.1rem 0.4rem', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)' }}>
                              {ref.sourceType}
                            </span>
                          )}
                          {(ref.publishedYear || ref.publishedDate) && (
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                              {ref.publishedYear || ref.publishedDate}
                            </span>
                          )}
                        </div>
                      </div>
                      {(ref.publisher || ref.authorOrSource) && (
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                          Source: {ref.publisher || ref.authorOrSource}
                        </div>
                      )}
                      {ref.annotation && (
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', margin: 0, marginTop: '0.2rem', lineHeight: 1.5 }}>
                          {ref.annotation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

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
                {article.author?.verifiedOwnershipStatement || primaryAuthor.verifiedStatementDefault}
              </p>

              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                {article.author?.bio || primaryAuthor.bio}
              </p>

              <div className="flex items-center gap-3" style={{ flexWrap: 'wrap' }}>
                <Button
                  variant="primary"
                  size="sm"
                  asLink
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                >
                  Consult with {primaryAuthor.name}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  asLink
                  href={primaryAuthor.canonicalPath}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(primaryAuthor.canonicalPath);
                  }}
                >
                  About {primaryAuthor.name}
                </Button>
                <a
                  href={primaryAuthor.sameAs.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${primaryAuthor.name} LinkedIn Profile`}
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
                <a
                  href={primaryAuthor.sameAs.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${primaryAuthor.name} GitHub Profile`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    fontWeight: 600
                  }}
                >
                  <GithubIcon size={14} /> View GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Technical Service Bridge (If linked) */}
      {relatedService && (
        <section className="section section-subtle section-bordered">
          <div className="container-narrow">
            <div className="card" style={{ padding: 'var(--space-6)', backgroundColor: 'var(--bg-surface)' }}>
              <div className="flex items-center gap-2" style={{ marginBottom: 'var(--space-2)' }}>
                <Layers size={16} color="var(--accent-blue)" />
                <span className="section-label section-label-blue" style={{ margin: 0 }}>
                  Related Technical Capability & Service
                </span>
              </div>
              <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>
                {relatedService.title}
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>
                {relatedService.tagline || relatedService.overview}
              </p>
              <Button
                variant="primary"
                size="sm"
                asLink
                href={`/services/${relatedService.id}`}
                icon={<ArrowRight size={14} />}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/services/${relatedService.id}`);
                }}
              >
                Explore {relatedService.title} Details
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Related Production Case Study Bridge (If linked) */}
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
                asLink
                href={`/work/${relatedProject.slug}`}
                icon={<ArrowRight size={14} />}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/work/${relatedProject.slug}`);
                }}
              >
                Inspect Case Study Proof
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Related Engineering Insights (If linked) */}
      {relatedInsights.length > 0 && (
        <section className="section section-bordered">
          <div className="container-narrow">
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <span className="section-label">Related Architectural Breakdowns</span>
              <h2 style={{ fontSize: 'var(--text-2xl)', marginTop: 'var(--space-2)', marginBottom: 0 }}>
                Continue Reading Engineering Insights
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {relatedInsights.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="card card-interactive"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/insights/${rel.slug}`);
                  }}
                  style={{
                    padding: 'var(--space-5)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    textDecoration: 'none',
                    color: 'inherit',
                    cursor: 'pointer'
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between" style={{ marginBottom: 'var(--space-2)' }}>
                      <Badge variant="blue">{rel.category}</Badge>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        {rel.readTime}
                      </span>
                    </div>
                    <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)', lineHeight: 1.4, color: 'var(--text-primary)' }}>
                      {rel.title}
                    </h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                      {rel.summary}
                    </p>
                  </div>
                  <div style={{ marginTop: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-blue)', fontSize: 'var(--text-xs)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                    Read Blueprint <ArrowRight size={13} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contextual CTA (Dynamic or Default) */}
      <section className="section section-contrast text-center">
        <div className="container-narrow">
          <h2 style={{ color: '#F8FAFC', marginBottom: 'var(--space-3)' }}>
            {article.cta?.headline || article.cta?.title || 'Building something similar for your business?'}
          </h2>
          <p style={{ color: '#94A3B8', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>
            {article.cta?.subtext || article.cta?.description || "Let's discuss your system requirements and build an automated, scalable solution."}
          </p>
          <Button
            variant="primary"
            size="lg"
            asLink
            href={article.cta?.targetPath || article.cta?.buttonLink || '/contact'}
            icon={<ArrowRight size={18} />}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(article.cta?.targetPath || article.cta?.buttonLink || '/contact');
            }}
          >
            {article.cta?.buttonText || 'Start a Conversation'}
          </Button>
        </div>
      </section>
    </div>
  );
};

