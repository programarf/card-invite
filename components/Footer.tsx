import React from 'react';

export const Footer: React.FC = () => {
  return (
    <>
      <footer className="bg-black py-12 text-center text-gray-600 border-t border-gray-900 mb-20">
        <p className="brand-font text-2xl text-gray-800 mb-2">DULCE BOMBÓN</p>
        <p>© 2024 K-Pop Celestial Squad.</p>
      </footer>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/90 to-transparent z-50">
        <a 
          href="https://wa.me/?text=¡Hola%20Dulce%20Bombón!%20Confirmo%20mi%20asistencia%20a%20tu%20Comeback%20Legendario.%20¡Ahí%20estaré%20para%20la%20batalla!"
          target="_blank"
          rel="noreferrer"
          className="block w-full max-w-md mx-auto bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-center font-bold py-4 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all transform hover:scale-105 active:scale-95 uppercase tracking-wider"
        >
          Confirmar Asistencia (WhatsApp)
        </a>
      </div>
    </>
  );
};