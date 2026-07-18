import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Skills.css';

const Skills = () => {
  const { portfolioData } = usePortfolio();
  const { skillsCategories } = portfolioData;
  const sectionRef = useIntersectionObserver();

  return (
    <section id="skills" className="section-container" ref={sectionRef}>
      <h2 className="section-title reveal-up in-view">Technical Skills</h2>
      
      <div className="skills-grid">
        {skillsCategories.map((category, index) => (
          <div key={index} className="skill-card glass-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="skill-header">
              <span className="skill-icon">{category.icon}</span>
              <h3 className="skill-category-title">{category.title}</h3>
            </div>
            
            <ul className="skill-list">
              {category.skills.map((skill, skillIndex) => (
                <li key={skillIndex} className="skill-item">
                  <span className="skill-dot"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
