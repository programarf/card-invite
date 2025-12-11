import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

const SCRIPT_LINES = [
  { text: "En un mundo donde el brillo y el ritmo protegen la paz...", type: "narrator", delay: 1000 },
  { text: "Una nueva heroína está por cumplir una misión especial.", type: "narrator", delay: 3000 },
  { text: "✨ WHOOSH ✨", type: "sfx", delay: 4500 },
  { text: "Su nombre... es Dulce Bombón.", type: "hero", delay: 5500 },
  { text: "Pequeña en tamaño... pero gigantesca en corazón.", type: "hero", delay: 7500 },
  { text: "🔥 BEAT DROP 🔥", type: "sfx", delay: 9000 },
  { text: "Los demonios de la sombra han despertado...", type: "dark", delay: 10000 },
  { text: "Solo un escuadrón lleno de luz, amistad y K-Pop podrá detenerlos.", type: "narrator", delay: 12000 },
  { text: "Este 13 de diciembre... la batalla final comenzará.", type: "action", delay: 14000 },
  { text: "Dulce Bombón llama a sus guerreros...", type: "narrator", delay: 16000 },
  { text: "Ven a brillar... ¡y trae mucho glitter!", type: "final", delay: 18000 }
];

export const StoryTrailer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    if (isPlaying && currentIndex < SCRIPT_LINES.length - 1) {
       const nextLineDelay = currentIndex === -1 ? 0 : (SCRIPT_LINES[currentIndex + 1].delay - (currentIndex > -1 ? SCRIPT_LINES[currentIndex].delay : 0));
       // Simply use fixed intervals for demo smoothness rather than strict absolute timestamps
       const duration = 2500; 

       timeout = setTimeout(() => {
         setCurrentIndex(prev => prev + 1);
       }, duration);
    } else if (isPlaying && currentIndex >= SCRIPT_LINES.length - 1) {
        // End of script
    }

    return () => clearTimeout(timeout);
  }, [isPlaying, currentIndex]);

  const startTrailer = () => {
    setHasStarted(true);
    setIsPlaying(true);
    setCurrentIndex(0);
  };

  const renderLine = (line: typeof SCRIPT_LINES[0], index: number) => {
    const isActive = index === currentIndex;
    const isPast = index < currentIndex;
    
    let styleClass = "text-gray-400 text-lg transition-all duration-500";
    if (isActive) styleClass = "text-white text-2xl md:text-3xl font-bold scale-105 neon-text transition-all duration-300";
    if (isPast) styleClass = "text-gray-600 text-base blur-[1px] opacity-50";

    if (line.type === 'sfx') return isActive ? <div key={index} className="my-4 text-yellow-400 font-black text-4xl animate-bounce">{line.text}</div> : null;

    return (
      <div key={index} className={`my-4 transition-all duration-700 ${styleClass}`}>
        {line.text}
      </div>
    );
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-black to-black"></div>
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mb-12">
          <h3 className="text-3xl brand-font text-pink-500 mb-2">OFFICIAL TEASER</h3>
          <div className="h-1 w-20 bg-pink-500 mx-auto"></div>
        </div>

        {!hasStarted ? (
           <button 
             onClick={startTrailer}
             className="group relative inline-flex items-center justify-center px-8 py-6 text-lg font-bold text-white transition-all duration-200 bg-pink-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-600 hover:bg-pink-500 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(236,72,153,0.5)]"
           >
             <div className="absolute top-0 right-0 -mr-2 -mt-2 w-6 h-6 rounded-full bg-cyan-400 animate-ping"></div>
             <Sparkles className="mr-2" /> REPRODUCIR TRÁILER
           </button>
        ) : (
          <div className="max-w-3xl mx-auto min-h-[400px] flex flex-col justify-center">
            {SCRIPT_LINES.map((line, idx) => (idx <= currentIndex ? renderLine(line, idx) : null))}
            
            {currentIndex >= SCRIPT_LINES.length - 1 && (
               <div className="mt-12 animate-fade-in-up">
                 <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-500 to-purple-500 brand-font mb-4">
                   DULCE BOMBÓN:
                   <br />
                   THE BIRTHDAY COMEBACK
                 </h1>
                 <button onClick={() => { setCurrentIndex(-1); setIsPlaying(false); setHasStarted(false); }} className="text-sm text-gray-500 hover:text-white underline">
                   Ver de nuevo
                 </button>
               </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};