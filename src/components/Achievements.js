import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Achievements.css';

const Achievements = () => {
  const { portfolioData } = usePortfolio();
  const { achievements } = portfolioData;
  const sectionRef = useIntersectionObserver();

  return (
    <section id="achievements" className="section-container" ref={sectionRef}>
      <h2 className="section-title reveal-up in-view">Achievements & Certifications</h2>
      
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <div key={index} className="achievement-card glass-card animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
            <div className="achievement-icon">{item.icon}</div>
            <div className="achievement-info">
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-issuer">{item.issuer}</p>
              <span className="achievement-date">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
