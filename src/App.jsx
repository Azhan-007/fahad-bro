import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import QuranVerse from './components/QuranVerse';
import Countdown from './components/Countdown';
import Events from './components/Events';
import Dua from './components/Dua';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';

function App() {
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    if (!isEntered) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
  }, [isEntered]);

  return (
    <div className="relative min-h-screen bg-pearl text-royal selection:bg-gold/30 selection:text-royal font-sans overflow-hidden">
      
      <AnimatePresence>
        {!isEntered && <WelcomeScreen onEnter={() => setIsEntered(true)} />}
      </AnimatePresence>
      {/* Subtle Islamic Geometric Overlay Fixed to Background */}
      <div className="bg-islamic-pattern"></div>
      
      {/* Cinematic Lighting & Particles */}
      <ParticlesBackground />
      
      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center w-full">
        <Hero />

        {/* Quran Verse */}
        <div className="w-full relative z-20 mt-8 md:mt-16">
          <QuranVerse />
        </div>
        
        {/* Countdown */}
        <div className="w-full relative mt-0 z-20">
          <Countdown />
        </div>
        
        <div className="w-full relative z-10 mt-8 md:mt-12">
          <Events />
        </div>
        
        <div className="w-full relative z-20 mt-4 md:mt-8">
          <Dua />
        </div>
      </main>
      
      <Footer />
      <AudioPlayer isEntered={isEntered} />
    </div>
  );
}

export default App;
