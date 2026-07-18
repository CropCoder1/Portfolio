import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './About.css';

const About = () => {
  const { portfolioData } = usePortfolio();
  const { personalInfo } = portfolioData;
  const titleRef = useIntersectionObserver();
  const cardRef = useIntersectionObserver();

  return (
    <section id="about" className="section-container">
      <h2 ref={titleRef} className="section-title reveal-up">About Me</h2>
      
      <div ref={cardRef} className="about-content glass-card reveal-up delay-200">
        <div className="about-text">
          <p className="greeting">{personalInfo.aboutGreeting}</p>
          <p className="intro">
            {personalInfo.aboutIntro}
          </p>
          
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Name</span>
              <span className="info-value">{personalInfo.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Education</span>
              <span className="info-value">{personalInfo.education}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Institution</span>
              <span className="info-value">{personalInfo.institution}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Interests</span>
              <span className="info-value">{personalInfo.interests}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
