import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F07528] border-t border-black/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Copyright */}
        <p className="text-[11px] text-black/80 font-bold uppercase tracking-widest text-center md:text-left">
          © 2026 FÁBRICA DE MONSTROS. TODOS OS DIREITOS RESERVADOS.
        </p>

        {/* Right Social Links */}
        <div className="flex items-center gap-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-black/80 hover:text-black font-bold tracking-widest uppercase transition-colors"
          >
            INSTAGRAM
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-black/80 hover:text-black font-bold tracking-widest uppercase transition-colors"
          >
            YOUTUBE
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-black/80 hover:text-black font-bold tracking-widest uppercase transition-colors"
          >
            FACEBOOK
          </a>
        </div>
      </div>
    </footer>
  );
};
