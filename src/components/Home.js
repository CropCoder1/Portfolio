import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Home.css';

const Home = () => {
  const { portfolioData } = usePortfolio();
  const { personalInfo } = portfolioData;
  const contentRef = useIntersectionObserver();
  const imageRef = useIntersectionObserver();

  return (
    <section id="home" className="section-container home-section">
      <div ref={contentRef} className="home-content reveal-left">
        <h2 className="greeting">Hello, I'm</h2>
        <h1 className="name gradient-text">{personalInfo.name}</h1>
        <h3 className="role">{personalInfo.role}</h3>
        
        <p className="description">
          {personalInfo.shortDescription}
        </p>
        
        <div className="cta-container">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      
      <div ref={imageRef} className="home-image reveal-right delay-200">
        <div className="profile-placeholder">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          {personalInfo.photo ? (
            <img src={personalInfo.photo} alt="Profile" className="avatar profile-photo" style={{ objectFit: 'cover' }} />
          ) : (
            <div className="avatar">
             <span className="avatar-text">{personalInfo.initials}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Home;
