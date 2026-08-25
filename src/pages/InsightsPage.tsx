import React, { useEffect, useState } from 'react';
import { insightsData } from '../data/insights';
import { InsightCard } from '../components/cards/InsightCard';
import { FinalCTA } from '../components/layout/FinalCTA';
import { updatePageSEO } from '../utils/seo';

interface InsightsPageProps {
  onNavigate: (path: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    updatePageSEO(
      'Insights & Engineering Articles | BuildWithAfolayan',
      'In-depth breakdowns on system design, idempotent webhook pipelines, deterministic AI extraction, and sub-second web performance.',
      '/insights'
    );
  }, []);

  const categories = ['All', 'Engineering', 'Automation', 'Web'];

  const filteredArticles =
    selectedCategory === 'All'
      ? insightsData
      : insightsData.filter((a) => a.category === selectedCategory);

  return (
    <div className="insights-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Publishing & Architecture</span>
            <h1 className="section-title">Insights, Systems & Engineering Notes</h1>
            <p className="section-description">
              Technical breakdowns, architecture patterns, and operational lessons from building and scaling production software.
            </p>
          </div>

          <div className="filter-tabs">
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

          <div className="grid grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <InsightCard
                key={article.slug}
                article={article}
                onSelect={(slug) => onNavigate(`/insights/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
