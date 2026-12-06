import React, { useEffect, useState } from 'react';
import AnimatedBackground from './ThreeD/Background';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Home from './components/Home';
import About from './components/About';
import SkillSpheres from './components/SkillSphere';
import ProjectsSection from './components/ProjectsSection';
import WorkExperience from './components/WorkExperience';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App = () => {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="app-shell">
      <AnimatedBackground />
      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <CommandPalette isOpen={commandOpen} onClose={() => setCommandOpen(false)} />
      <main className="main-content">
        <Home />
        <About />
        <SkillSpheres />
        <ProjectsSection />
        <WorkExperience />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
