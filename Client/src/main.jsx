
import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import Navbar from './sections/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Feedback from './sections/Feedback';
import Dashboard from './sections/Dashboard';
import Footer from './sections/Footer';
import Snowfall from './sections/Snowfall';

import './style.css';

const links = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'contact',
  'feedback'
];

function App() {
  const [page, setPage] = useState(() =>
    location.hash.slice(1) || 'home'
  );

  useEffect(() => {
    const change = () => {
      const currentPage = location.hash.slice(1) || 'home';
      setPage(currentPage);
    };

    window.addEventListener('hashchange', change);

    return () => {
      window.removeEventListener('hashchange', change);
    };
  }, []);

  // Keep Dashboard separate from the public portfolio
  if (page === 'dashboard') {
    return (
      <>
        <Dashboard />
        <Footer />
      </>
    );
  }

  // Public single-page portfolio
  return (
    <>
      <Snowfall />

      <Navbar links={links} page={page} />

      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
        <Feedback />
      </main>

      <Footer />
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
