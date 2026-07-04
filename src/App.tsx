import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { Chatbot } from './components/Chatbot';
import { LoadingScreen } from './components/LoadingScreen';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { GithubStats } from './sections/GithubStats';
import { Education } from './sections/Education';
import { Certifications } from './sections/Certifications';
import { Achievements } from './sections/Achievements';
import { TechCloud } from './sections/TechCloud';
import { ResearchPlaceholders } from './sections/ResearchPlaceholders';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';

function AppContent() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <>
      {/* Scroll indicator overlay */}
      <ScrollProgress />
      
      {/* Custom dynamic cursor dot */}
      <CustomCursor />
      
      {/* Ambient background particles & grid */}
      <BackgroundCanvas />
      
      {/* Header navbar */}
      <Navbar />
      
      {/* Main sections container */}
      <main className="relative z-10 w-full overflow-x-hidden">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GithubStats />
        <Education />
        <Certifications />
        <Achievements />
        <TechCloud />
        <ResearchPlaceholders />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer element */}
      <Footer />
      
      {/* Dynamic chatbot bubble */}
      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
