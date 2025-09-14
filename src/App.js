import React from 'react';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import AIChatbot from './components/AIChatbot';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen">
      <Background3D />
      <div className="relative z-10">
        <Hero />
        <AIChatbot />
        <Skills />
        <Projects />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}

export default App;
