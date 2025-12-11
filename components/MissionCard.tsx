import React from 'react';
import { INVITATION_DATA } from '../types';
import { MapPin, Calendar, Clock, Music } from 'lucide-react';

export const MissionCard: React.FC = () => {
  return (
    <section id="mission" className="py-20 px-4 bg-slate-900 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl brand-font text-white mb-4">
            <span className="text-cyan-400">///</span> INFORME DE MISIÓN
          </h2>
          <p className="text-gray-400">CLASIFICADO: NIVEL ULTRA GLITTER</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: Time & Date */}
          <div className="bg-slate-800/50 border border-purple-500/30 p-8 rounded-xl backdrop-blur-sm hover:border-pink-500 transition-colors group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-pink-600/20 rounded-lg text-pink-400 group-hover:text-pink-300 group-hover:scale-110 transition-transform">
                <Calendar size={32} />
              </div>
              <div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Fecha de Ejecución</p>
                <p className="text-2xl font-bold text-white">{INVITATION_DATA.date}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="p-3 bg-cyan-600/20 rounded-lg text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-transform">
                <Clock size={32} />
              </div>
              <div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Hora H</p>
                <p className="text-2xl font-bold text-white">{INVITATION_DATA.time}</p>
              </div>
            </div>
          </div>

          {/* Card 2: Location */}
          <div className="bg-slate-800/50 border border-purple-500/30 p-8 rounded-xl backdrop-blur-sm hover:border-pink-500 transition-colors group">
             <div className="flex items-start gap-4 mb-2">
              <div className="p-3 bg-purple-600/20 rounded-lg text-purple-400 group-hover:text-purple-300 group-hover:scale-110 transition-transform">
                <MapPin size={32} />
              </div>
              <div>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Zona de Aterrizaje</p>
                <p className="text-xl font-bold text-white leading-tight">{INVITATION_DATA.locationName}</p>
                <p className="text-gray-400 mt-2">{INVITATION_DATA.address}</p>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INVITATION_DATA.address + ' ' + INVITATION_DATA.locationName)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 text-sm text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-pink-900/40 to-purple-900/40 border border-pink-500/20 p-6 rounded-xl text-center">
            <Music className="inline-block mb-3 text-pink-400" size={24}/>
            <p className="text-lg italic text-gray-200">
              "Prepárate para un mundo lleno de brillos, música y poder mágico. ¡El comeback más épico del universo!"
            </p>
        </div>
      </div>
    </section>
  );
};