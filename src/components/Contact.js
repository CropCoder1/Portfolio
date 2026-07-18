import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Contact.css';

const Contact = () => {
  const { portfolioData } = usePortfolio();
  const { contact } = portfolioData;
  const sectionRef = useIntersectionObserver();

  return (
    <section id="contact" className="section-container" ref={sectionRef}>
      <h2 className="section-title reveal-up interactive">Get In Touch</h2>
      
      <div className="contact-wrapper glass-card animate-fade-in stagger">
        <div className="contact-info">
          <h3 className="interactive">Let's Connect!</h3>
          <p className="fade">{contact.intro}</p>
          
          <div className="contact-methods">
            <a href={`mailto:${contact.email}`} className="contact-method glass-card reveal-left interactive click-animate">
              <span className="contact-icon">📧</span>
              <div className="method-details">
                <span className="method-name">Email</span>
                <span className="method-value">{contact.email}</span>
              </div>
            </a>
            
            <a href="https://www.linkedin.com/in/shivnayan-thakare-320919292/" target="_blank" rel="noopener noreferrer" className="contact-method glass-card reveal-left interactive click-animate">
              <span className="contact-icon">💼</span>
              <div className="method-details">
                <span className="method-name">LinkedIn</span>
                <span className="method-value">{contact.linkedinDisplay}</span>
              </div>
            </a>
            
            <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer" className="contact-method glass-card reveal-left interactive click-animate">
              <span className="contact-icon">🐙</span>
              <div className="method-details">
                <span className="method-name">GitHub</span>
                <span className="method-value">{contact.githubDisplay}</span >
              </div>
            </a>
            
            <a href={contact.phoneUrl} className="contact-method glass-card reveal-left interactive click-animate">
              <span className="contact-icon">📱</span>
              <div className="method-details">
                <span className="method-name">Phone</span>
                <span className="method-value">{contact.phoneDisplay}</span>
              </div>
            </a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group reveal-up">
            <label htmlFor="name">Name</label>
            <input className="interactive" type="text" id="name" placeholder="name" required />
          </div>
          
          <div className="form-group reveal-up">
            <label htmlFor="email">Email</label>
            <input className="interactive" type="email" id="email" placeholder="email" required />
          </div>
          
          <div className="form-group reveal-up">
            <label htmlFor="message">Message</label>
            <textarea className="interactive" id="message" rows="5" placeholder="Your message here..." required></textarea>
          </div>
          
          <button type="submit" className="btn btn-primary submit-btn reveal-up interactive click-animate">
            Send Message
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </button>
        </form>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {portfolioData.personalInfo.name}. </p>
      </footer>
    </section>
  );
};

export default Contact;
