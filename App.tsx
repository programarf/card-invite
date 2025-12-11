import React from 'react';
import { Hero } from './components/Hero';
import { MissionCard } from './components/MissionCard';
import { StoryTrailer } from './components/StoryTrailer';
import { SquadGenerator } from './components/SquadGenerator';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-[#0f0b1e] text-white selection:bg-pink-500 selection:text-white">
      <Hero />
      <MissionCard />
      <StoryTrailer />
      <SquadGenerator />
      <Footer />
    </main>
  );
}

export default App;