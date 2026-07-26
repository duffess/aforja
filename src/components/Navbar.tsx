import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-5 px-4 pointer-events-none">
      {/* Floating Pill Header Container */}
      <div className="max-w-3xl mx-auto bg-[#2A2D32]/85 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2.5 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center shadow-2xl pointer-events-auto">
        {/* Left Logo image */}
        <div className="flex items-center justify-start">
          <a href="#" className="flex items-center text-decoration-none group">
            <img
              src="/assets/logo.png"
              alt="FÁBRICA DE MONSTROS"
              className="h-7 sm:h-8 w-auto object-contain hover:scale-105 transition-transform"
            />
          </a>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center justify-center gap-8">
          <button
            onClick={() => scrollToSection('faq')}
            className="text-[11px] tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium transition-colors bg-transparent border-none cursor-pointer uppercase"
          >
            DÚVIDAS
          </button>
          <button
            onClick={() => scrollToSection('diferenciais')}
            className="text-[11px] tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium transition-colors bg-transparent border-none cursor-pointer uppercase"
          >
            DIFERENCIAIS
          </button>
          <button
            onClick={() => scrollToSection('metodologia')}
            className="text-[11px] tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium transition-colors bg-transparent border-none cursor-pointer uppercase"
          >
            METODOLOGIA
          </button>
        </nav>

        {/* Right CTA Pill Button */}
        <div className="hidden md:flex items-center justify-end">
          <button
            onClick={onOpenModal}
            className="bg-[#F07528] hover:bg-[#ff8539] text-[#050505] font-sans text-xs tracking-[0.14em] font-semibold py-2 px-5 rounded-full transition-all shadow-md hover:scale-105 uppercase"
          >
            MATRICULE-SE
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center justify-end">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-1 bg-transparent border-none cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-3xl mx-auto mt-2 bg-[#1C1E22]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col gap-3 shadow-2xl pointer-events-auto">
          <button
            onClick={() => scrollToSection('faq')}
            className="text-left text-xs tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium py-1.5 uppercase bg-transparent border-none"
          >
            DÚVIDAS
          </button>
          <button
            onClick={() => scrollToSection('diferenciais')}
            className="text-left text-xs tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium py-1.5 uppercase bg-transparent border-none"
          >
            DIFERENCIAIS
          </button>
          <button
            onClick={() => scrollToSection('metodologia')}
            className="text-left text-xs tracking-[0.14em] text-[#D4D4D8] hover:text-white font-medium py-1.5 uppercase bg-transparent border-none"
          >
            METODOLOGIA
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenModal();
            }}
            className="bg-[#F07528] text-[#050505] font-sans text-xs tracking-[0.14em] font-semibold py-2.5 px-5 rounded-full w-full mt-1 uppercase"
          >
            MATRICULE-SE
          </button>
        </div>
      )}
    </header>
  );
};
