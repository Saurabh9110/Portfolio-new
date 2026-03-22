import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Training from './components/Training';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Training />
      <Achievements />
      <Certificates />
      <Education />
      <Footer />
    </div>
  );
}

export default App;
