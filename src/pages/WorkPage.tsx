import React, { useEffect, useState } from 'react';
import { projectsData } from '../data/projects';
import { ProjectCard } from '../components/cards/ProjectCard';
import { FinalCTA } from '../components/layout/FinalCTA';
import { updatePageSEO } from '../utils/seo';

interface WorkPageProps {
  onNavigate: (path: string) => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    updatePageSEO(
      'Selected Work & Case Studies | BuildWithAfolayan',
      'Explore production systems shipped across custom websites, AI workflow automation, backend APIs, and internal business tools.',
      '/work'
    );
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <div className="work-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label section-label-emerald">Proof Library</span>
            <h1 className="section-title">Selected Work & Shipped Systems</h1>
            <p className="section-description">
              Every project below is a real production asset built to eliminate operational bottlenecks, reduce manual friction, and accelerate revenue.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="filter-tabs">
            {['All', 'Websites', 'Automations', 'Backend Systems', 'Business Tools'].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={(slug) => onNavigate(`/work/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
