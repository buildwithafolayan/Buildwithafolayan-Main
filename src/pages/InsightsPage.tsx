import React, { useEffect, useState } from 'react';
import { insightsData } from '../data/insights';
import { InsightCard } from '../components/cards/InsightCard';
import { FinalCTA } from '../components/layout/FinalCTA';
import { updatePageSEO } from '../utils/seo';
import { Search, Sparkles, BookOpen } from 'lucide-react';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    updatePageSEO(
      'Technical Insights, Systems Architecture & Engineering Notes | Favour Afolayan',
      'Original technical articles and systems design blueprints by Favour Afolayan. Deep dives on multi-tenant AI, idempotent webhooks, PostgreSQL concurrency, and edge migrations.',
      '/insights'
    );
  }, []);

  const categories = ['All', 'Engineering', 'Architecture', 'Automation', 'Web'];

  const filteredArticles = insightsData.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.primaryTopic?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.thesis?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.searchIntent?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.keywords?.some((kw) => kw.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesQuery;
  });

  return (
    <div className="insights-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Engineering Articles & System Design</span>
            <h1 className="section-title">Insights, Architecture & Production Notes</h1>
            <p className="section-description">
              Original technical articles, architectural breakdowns, and operational lessons researched, coded, and authored by <strong>Favour Afolayan</strong> from real-world production systems.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
              flexWrap: 'wrap',
              marginBottom: 'var(--space-8)'
            }}
          >
            {/* Filter Tabs */}
            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword Search Input */}
            <div style={{ position: 'relative', minWidth: '260px', flex: '1', maxWidth: '380px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="text"
                placeholder="Search topics (e.g. Postgres, AI, Webhooks, SSE)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input"
                style={{
                  paddingLeft: '36px',
                  paddingTop: '0.55rem',
                  paddingBottom: '0.55rem',
                  fontSize: 'var(--text-xs)'
                }}
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <InsightCard
                  key={article.slug}
                  article={article}
                  onSelect={(slug) => onNavigate(`/insights/${slug}`)}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: 'var(--space-12) var(--space-6)',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <BookOpen size={32} color="var(--text-muted)" style={{ margin: '0 auto var(--space-3)' }} />
              <h3 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-2)' }}>No matching articles found</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                Try adjusting your search terms or selecting "All" categories.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
