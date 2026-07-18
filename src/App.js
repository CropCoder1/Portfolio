import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Videos from './components/Videos';
import { PortfolioProvider } from './context/PortfolioContext';
import EditProfileModal from './components/EditProfileModal';
import './App.css'; // For component-specific global overrides if any
import './animations.css';
import CursorFollower from './components/CursorFollower';

function App() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <PortfolioProvider>
      <div className="App">
      <CursorFollower />
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Interests />
        <Videos />
        <Contact />
      </main>
      </div>
      
      <button 
        className="edit-toggle-btn" 
        onClick={() => setIsEditModalOpen(true)}
        title="Edit Profile"
      >
        ✏️
      </button>
      
      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
      />
    </PortfolioProvider>
  );
}

export default App;
