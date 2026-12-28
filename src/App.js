import React from 'react';
import { AppProvider } from './context/AppContext';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import Navbar from './components/layout/Navbar/Navbar';
import OpeningScene from './components/common/PointCloud/OpeningScene';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import Experience from './components/sections/Experience/Experience';
import Projects from './components/sections/Projects/Projects';
import Skills from './components/sections/Skills/Skills';
import Education from './components/sections/Education/Education';
import Contact from './components/sections/Contact/Contact';
import Footer from './components/layout/Footer/Footer';
import ChatWidget from './components/common/ChatWidget/ChatWidget';

function App() {
  return (
    <AppProvider>
      <ErrorBoundary>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <OpeningScene>
            <Hero />
            <About />
          </OpeningScene>
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
        <ChatWidget />
      </ErrorBoundary>
    </AppProvider>
  );
}

export default App;
