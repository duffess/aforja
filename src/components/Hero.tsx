import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

interface HeroProps {
  onOpenModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background Parallax Effect
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Hero Content Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1 } });

      tl.fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, delay: 0.2 })
        .fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
        .fromTo(descRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6')
        .fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToUnidades = () => {
    const element = document.getElementById('diferenciais');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-start pt-32 pb-20 overflow-hidden"
    >
      {/* Background Image with Parallax & Overlay */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{
          backgroundImage: `url('/assets/hero-bg.png')`,
        }}
      >
        {/* Darkening Gradients */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#070709]" />
      </div>

      {/* Hero Left Aligned Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full flex flex-col items-start text-left">
        <div className="max-w-2xl">
          <h1
            ref={titleRef}
            className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-[0.88] uppercase mb-2"
          >
            <span className="bg-[#ffffff] bg-clip-text text-transparent block">
              FÁBRICA DE
            </span>
            <span className="bg-gradient-to-b from-[#FFFFFF] to-[#6A7282] bg-clip-text text-transparent block">
              MONSTROS
            </span>
          </h1>
          <h2
            ref={subtitleRef}
            className="bg-gradient-to-b from-[#FFFFFF] to-[#EBA92F] bg-clip-text text-transparent font-heading text-3xl sm:text-4xl md:text-5xl tracking-wider uppercase mb-8"
          >
            CAMPO GRANDE - RJ
          </h2>

          {/* Description Paragraph with Vertical Orange Bar */}
          <div ref={descRef} className="flex items-stretch gap-4 mb-10 max-w-xl">
            <div className="w-[3px] bg-[#F07528] rounded-full shrink-0" />
            <p className="text-sm sm:text-base md:text-lg text-[#D4D4D8] leading-relaxed font-normal">
              Não somos apenas uma academia. Somos uma indústria de transformação pessoal. Construa sua melhor versão com a estrutura mais pesada do mercado.
            </p>
          </div>

          {/* Action Buttons */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
          >
            <button
              onClick={onOpenModal}
              className="bg-[#F07528] hover:bg-[#ff8539] text-white font-heading text-sm sm:text-base tracking-[0.16em] font-bold py-3.5 px-8 rounded-sm transition-all shadow-lg flex items-center justify-center gap-3 w-full sm:w-auto group cursor-pointer"
            >
              JUNTE-SE À REVOLUÇÃO
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToUnidades}
              className="border border-[#F07528] bg-black/40 hover:bg-[#F07528]/10 text-[#F07528] font-heading text-sm sm:text-base tracking-[0.16em] font-bold py-3.5 px-8 rounded-sm transition-all flex items-center justify-center w-full sm:w-auto cursor-pointer"
            >
              CONHEÇA AS UNIDADES
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
