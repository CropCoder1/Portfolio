import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Education.css';

const Education = () => {
  const { portfolioData } = usePortfolio();
  const { educationHistory } = portfolioData;
  const sectionRef = useIntersectionObserver();

  return (
    <section id="education" className="section-container" ref={sectionRef}>
      <h2 className="section-title reveal-up in-view">Education</h2>
      
      <div className="timeline">
        {educationHistory.map((edu, index) => (
          <div key={index} className="timeline-item animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-card">
              <span className="timeline-year">{edu.year}</span>
              <h3 className="timeline-degree">{edu.degree}</h3>
              <h4 className="timeline-field">{edu.field}</h4>
              <p className="timeline-institution">{edu.institution}</p>
              <p className="timeline-description">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
