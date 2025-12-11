import React, { useState } from 'react';
import { generateWarriorPersona } from '../services/geminiService';
import { WarriorPersona } from '../types';
import { Sparkles, Zap, Shield, Loader2, Star } from 'lucide-react';

export const SquadGenerator: React.FC = () => {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [persona, setPersona] = useState<WarriorPersona | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setPersona(null);
    try {
      const result = await generateWarriorPersona(name);
      setPersona(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-slate-900 border-t border-pink-900/50">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="text-3xl md:text-5xl brand-font text-white mb-6">
          ÚNETE AL <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">SQUAD</span>
        </h2>
        <p className="text-gray-400 mb-8">
          Ingresa tu nombre para recibir tu identidad de Guerrero K-Pop y tu poder mágico para la batalla.
        </p>

        <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre aquí..."
            className="px-6 py-4 bg-slate-800 border-2 border-purple-500/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors w-full md:w-auto flex-grow text-lg"
          />
          <button
            type="submit"
            disabled={loading || !name.trim()}
            className="px-8 py-4 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(236,72,153,0.4)]"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Zap />}
            GENERAR ID
          </button>
        </form>

        {persona && (
          <div className="relative group perspective-1000">
             {/* Card Container */}
            <div className="relative bg-gradient-to-br from-slate-800 to-black p-1 rounded-2xl animate-fade-in-up">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative bg-slate-900 rounded-xl p-8 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Star size={100} />
                </div>

                <div className="text-center space-y-4">
                  <div className="inline-block px-3 py-1 bg-pink-900/50 border border-pink-500/30 rounded text-pink-300 text-xs tracking-widest uppercase">
                    Acceso Concedido
                  </div>
                  
                  <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 uppercase italic brand-font">
                    {persona.warriorName}
                  </h3>
                  
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent my-4"></div>

                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="bg-slate-800/50 p-3 rounded border border-gray-700">
                      <p className="text-xs text-gray-500 uppercase">Rol</p>
                      <p className="text-pink-400 font-bold">{persona.role}</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded border border-gray-700">
                       <p className="text-xs text-gray-500 uppercase">Elemento</p>
                       <p className="text-cyan-400 font-bold">{persona.element}</p>
                    </div>
                  </div>

                  <div className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-lg mt-4">
                    <div className="flex items-center gap-2 mb-2 text-purple-300">
                        <Sparkles size={16} />
                        <span className="text-xs uppercase font-bold">Habilidad Especial</span>
                    </div>
                    <p className="text-white text-lg font-medium">{persona.power}</p>
                  </div>

                  <p className="text-gray-400 italic mt-6">"{persona.quote}"</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-500 text-sm mt-6">¡Toma una captura de pantalla y compártela!</p>
          </div>
        )}
      </div>
    </section>
  );
};