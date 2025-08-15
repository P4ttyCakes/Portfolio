import React from 'react';
import './App.css';
import { NavBar } from './components/NavBar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import Education from './components/education';

function App() {
  return (
    <div className="App poker-theme">
      <NavBar />

      <Hero />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <Education />
    </div>
  );
}

export default App;
