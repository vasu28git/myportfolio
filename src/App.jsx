import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodingAndCertifications from './components/CodingAndCertifications';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';


function App() {
  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <CodingAndCertifications />
      </main>
      <Footer />
    </div>
  );
}

export default App;

