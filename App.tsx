import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <main className="bg-porcelain min-h-screen selection:bg-rich-black selection:text-champagne">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  );
}

export default App;