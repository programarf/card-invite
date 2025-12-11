import React from 'react';
import { INVITATION_DATA } from '../types';
import { Sparkles, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center p-4 overflow-hidden bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/80 z-0"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-600 rounded-full blur-[80px] opacity-50 animate-pulse z-0"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-600 rounded-full blur-[80px] opacity-50 animate-pulse z-0"></div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-pink-500 bg-pink-900/30 text-pink-300 text-sm font-bold tracking-widest uppercase mb-4 animate-bounce">
          <Sparkles size={16} />
          Incoming Transmission
          <Sparkles size={16} />
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 brand-font drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
          {INVITATION_DATA.heroName.toUpperCase()}
        </h1>

        <h2 className="text-2xl md:text-4xl font-bold text-white tracking-widest mt-2 neon-text">
          THE BIRTHDAY COMEBACK
        </h2>

        <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 my-6"></div>

        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light">
          Únete a la Gran Batalla contra los Demonios del Caos.
          <br />
          <span className="text-pink-400 font-bold">Tu presencia es la chispa.</span>
        </p>

        <a href="#mission" className="mt-8 group relative px-8 py-4 bg-transparent overflow-hidden rounded-md border-2 border-pink-500 text-white font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_30px_rgba(236,72,153,0.6)]">
          <span className="absolute inset-0 w-full h-full bg-pink-600/20 group-hover:bg-pink-600/40 transition-all"></span>
          <span className="relative flex items-center gap-3">
            <Play size={20} fill="white" />
            Aceptar Misión
          </span>
        </a>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500">
        <span className="text-xs uppercase tracking-widest">Scroll to Begin</span>
      </div>
    </section>
  );
};