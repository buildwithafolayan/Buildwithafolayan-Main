import React, { useEffect } from 'react';
import { servicesData } from '../data/services';
import { ServiceCard } from '../components/cards/ServiceCard';
import { FinalCTA } from '../components/layout/FinalCTA';
import { updatePageSEO } from '../utils/seo';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    updatePageSEO(
      'What I Build — Technical Services & Solutions | BuildWithAfolayan',
      'Specialized engineering services: Custom Websites, Workflow Automation, Backend Systems, and Internal Business Tools.',
      '/services'
    );
  }, []);

  return (
    <div className="services-page animate-fade-in">
      <section className="section section-hero section-bordered">
        <div className="container">
          <div className="section-heading-group">
            <span className="section-label">Productized Clarity</span>
            <h1 className="section-title">What I Build & How I Help</h1>
            <p className="section-description">
              I don't sell bloated agency packages or generic templates. Every engagement is customized to solve your specific operational bottlenecks and revenue goals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {servicesData.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={(id) => onNavigate(`/services/${id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA onNavigate={onNavigate} />
    </div>
  );
};
