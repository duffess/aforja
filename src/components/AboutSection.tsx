import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.94, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { sub: 'EQUIPAMENTOS', title: 'IMPORTADOS' },
    { sub: 'AMBIENTE', title: 'CLIMATIZADO' },
    { sub: 'ESTILO', title: 'INDUSTRIAL' },
    { sub: 'FOCO', title: 'RESULTADO' },
  ];

  return (
    <section
      ref={sectionRef}
      id="metodologia"
      className="py-28 text-white relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(7, 7, 9, 0.75), rgba(7, 7, 9, 0.85)), url('/assets/brick-texture.jpg')`,
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Box (Taller Box) */}
          <div ref={cardRef} className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md h-[560px] sm:h-[580px] bg-[#141518]/90 backdrop-blur-md border border-[#5A311A]/80 rounded-sm p-8 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
              {/* Vertical Watermark FORÇA */}
              <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-15">
                <span ref={watermarkRef} className="font-heading text-[180px] sm:text-[200px] leading-none text-[#525660] tracking-tighter block -rotate-90 transform font-bold">
                  FORÇA
                </span>
              </div>

              {/* Center Content inside Box */}
              <div className="relative z-10 text-center flex flex-col items-center">
                <h3 className="font-heading text-7xl sm:text-8xl text-white leading-none tracking-tight mb-2">
                  100%
                </h3>
                <p className="font-heading text-2xl sm:text-3xl text-[#F07528] tracking-widest uppercase">
                  HARDCORE
                </p>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div ref={contentRef} className="lg:col-span-7 flex flex-col gap-6">
            {/* Main Heading */}
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-wide uppercase leading-tight">
              NASCEMOS DO <span className="text-[#F07528]">FERRO</span> E DA{' '}
              <span className="text-[#F07528]">VONTADE</span>
            </h2>

            {/* Paragraph 1 */}
            <p className="text-[#D4D4D8] text-sm sm:text-base leading-relaxed font-normal">
              Inspirados pelo estilo fabril, trazemos a simplicidade, a funcionalidade e a robustez para o mundo do fitness. Nossas academias são mais do que meros espaços de exercício; são fábricas de transformação pessoal.
            </p>

            {/* Paragraph 2 */}
            <p className="text-[#D4D4D8] text-sm sm:text-base leading-relaxed font-normal">
              As formas, cores e estilos industriais permeiam cada centímetro, refletindo a força e a determinação que buscamos alcançar. Aqui, não existe atalho. Existe trabalho duro.
            </p>

            {/* 4 Features Horizontal Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#1F2126]">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-stretch gap-3">
                  <div className="w-[3px] bg-[#F07528] rounded-full shrink-0" />
                  <div className="flex flex-col justify-center">
                    <span className="text-[10px] text-[#A1A1AA] uppercase font-semibold tracking-wider block leading-none mb-1">
                      {feat.sub}
                    </span>
                    <span className="font-heading text-sm sm:text-base text-white tracking-wide leading-tight">
                      {feat.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
