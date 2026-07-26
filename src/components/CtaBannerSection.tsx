import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CtaBannerProps {
  onOpenModal: () => void;
}

export const CtaBannerSection: React.FC<CtaBannerProps> = ({ onOpenModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (containerRef.current) {
        gsap.fromTo(
          containerRef.current.children,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#F07528] relative overflow-hidden">
      {/* Subtle Pattern Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div ref={containerRef} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Giant Title */}
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tight mb-6">
          <span className="text-black block">ESTÁ PRONTO PARA</span>
          <span className="text-white block">MUDAR DE VIDA?</span>
        </h2>

        {/* Subtitle */}
        <p className="max-w-xl text-xs sm:text-sm md:text-base text-black font-bold tracking-wider uppercase leading-relaxed mb-12">
          A OPORTUNIDADE BATE NA PORTA, MAS QUEM ABRE É VOCÊ.<br />
          VENHA FAZER PARTE DA FAMÍLIA FÁBRICA.
        </p>

        {/* Solid Black Button */}
        <button
          onClick={onOpenModal}
          className="bg-black hover:bg-black/90 text-white font-sans text-xs sm:text-sm tracking-[0.16em] font-semibold py-4 px-10 rounded-none transition-all shadow-2xl hover:scale-105 cursor-pointer uppercase"
        >
          MATRICULE-SE AGORA
        </button>
      </div>
    </section>
  );
};
