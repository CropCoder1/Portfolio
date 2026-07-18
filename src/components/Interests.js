import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Interests.css'; // We'll create this minimal CSS

const Interests = () => {
  const { portfolioData } = usePortfolio();
  const { interests, academics } = portfolioData;
  const sectionRef = useIntersectionObserver();

  return (
    <section id="interests" className="section-container" ref={sectionRef}>
      <h2 className="section-title reveal-up in-view">Academics & Interests</h2>
      
      <div className="split-layout">
        <div className="academic-panel glass-card reveal-left delay-200 in-view">
          <h3><span className="icon">📚</span> Academic Subjects</h3>
          <ul className="styled-list">
            {academics.subjects.map((subject, idx) => (
              <li key={idx}>{subject}</li>
            ))}
          </ul>

          <h3 className="mt-4"><span className="icon">⚙️</span> Computer Architecture</h3>
          <ul className="styled-list">
            {academics.architectureTopics.map((topic, idx) => (
              <li key={idx}>{topic}</li>
            ))}
          </ul>
        </div>

        <div className="interests-grid reveal-right delay-400 in-view">
          {interests.map((interest, index) => (
            <div key={index} className="interest-card glass-card">
              <span className="interest-icon">{interest.icon}</span>
              <p className="interest-name">{interest.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
