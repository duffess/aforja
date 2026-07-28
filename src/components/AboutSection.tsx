import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phone Entrance Animation
      gsap.fromTo(
        phoneRef.current,
        { opacity: 0, scale: 0.92, y: 40 },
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

      // Content Entrance Animation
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
    { sub: 'APP EXCLUSIVO', title: 'TREINO NA TELA' },
    { sub: 'HISTÓRICO DE CARGA', title: 'EVOLUÇÃO REAL' },
    { sub: 'METAS SEMANAIS', title: 'CONTROLE TOTAL' },
    { sub: 'COMUNIDADE', title: 'ALUNOS ONLINE' },
  ];

  return (
    <section
      ref={sectionRef}
      id="metodologia"
      className="py-28 text-white relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(7, 7, 9, 0.78), rgba(7, 7, 9, 0.88)), url('/assets/brick-texture.jpg')`,
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual: Smartphone App Mockup */}
          <div ref={phoneRef} className="lg:col-span-5 flex justify-center relative">
            {/* Phone Outer Shell */}
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] bg-[#0E0F12] border border-[#27282F] rounded-[44px] p-4 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all hover:border-[#F07528]/40">
              
              {/* Floating Top Pill: "214 treinando agora" */}
              <div className="absolute -top-4 -left-4 sm:-left-6 z-20 bg-[#16181D]/95 backdrop-blur-md border border-[#2D2F38] rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs font-mono shadow-2xl">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F07528] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F07528]" />
                </span>
                <span className="text-[#E4E4E7] font-medium">
                  <strong className="text-[#F07528] font-bold">214</strong> treinando agora
                </span>
              </div>

              {/* Speaker / Camera Notch */}
              <div className="w-20 h-1.5 bg-[#20222A] rounded-full mx-auto mb-4" />

              {/* Phone Screen Inner UI */}
              <div className="bg-[#0A0B0D] border border-[#1C1D24] rounded-[32px] p-5 flex flex-col gap-5 text-left font-sans shadow-inner">
                {/* Greeting Header */}
                <div>
                  <span className="text-[11px] text-[#8E939B] font-medium block">
                    Bom treino,
                  </span>
                  <h4 className="font-heading text-2xl text-white tracking-wider uppercase flex items-center gap-1.5">
                    RAFAEL <span className="text-xl">💪</span>
                  </h4>
                </div>

                {/* Circular Weekly Goal Chart */}
                <div className="flex flex-col items-center justify-center py-1 relative">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#20222A"
                        strokeWidth="9"
                        fill="transparent"
                      />
                      {/* Orange Progress Arc */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#F07528"
                        strokeWidth="9"
                        fill="transparent"
                        strokeDasharray="251.2"
                        strokeDashoffset="55"
                        strokeLinecap="round"
                      />
                    </svg>
                    {/* Ring Inner Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-heading text-4xl text-white leading-none tracking-tight">
                        78%
                      </span>
                      <span className="text-[9px] text-[#A1A1AA] uppercase tracking-widest font-bold mt-1">
                        META SEMANAL
                      </span>
                    </div>
                  </div>
                </div>

                {/* Workout Card 1 */}
                <div className="bg-[#15171C] border border-[#242630] rounded-2xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Treino de hoje
                    </span>
                    <span className="text-[11px] text-[#8E939B] block mt-0.5">
                      Peito & Tríceps · 6 exercícios
                    </span>
                  </div>
                  <span className="bg-[#3D2115] text-[#F07528] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#5E2B16]/60">
                    50 min
                  </span>
                </div>

                {/* Workout Card 2 */}
                <div className="bg-[#15171C] border border-[#242630] rounded-2xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Supino reto
                    </span>
                    <span className="text-[11px] text-[#8E939B] block mt-0.5">
                      4x10 · última carga 62kg
                    </span>
                  </div>
                  <span className="bg-[#3D2115] text-[#F07528] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#5E2B16]/60">
                    +4kg
                  </span>
                </div>

                {/* Workout Card 3 */}
                <div className="bg-[#15171C] border border-[#242630] rounded-2xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      Sequência atual
                    </span>
                    <span className="text-[11px] text-[#8E939B] block mt-0.5">
                      Sem faltar treino
                    </span>
                  </div>
                  <span className="bg-[#3D2115] text-[#F07528] text-[11px] font-bold px-2.5 py-1 rounded-full border border-[#5E2B16]/60">
                    12 dias
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div ref={contentRef} className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-block">
              <span className="text-xs font-bold tracking-widest text-[#F07528] uppercase mb-2 block">
                TECNOLOGIA & ACOMPANHAMENTO
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-wide uppercase leading-tight">
                SEU TREINO NA <span className="text-[#F07528]">PALMA DA MÃO</span>
              </h2>
            </div>

            {/* Paragraph 1 */}
            <p className="text-[#D4D4D8] text-sm sm:text-base leading-relaxed font-normal">
              Desenvolvemos um aplicativo próprio e exclusivo para os alunos da Fábrica de Monstros. Nele, você acompanha sua rotina de treinos personalizada, registro de cargas e histórico de evolução em tempo real.
            </p>

            {/* Paragraph 2 */}
            <p className="text-[#D4D4D8] text-sm sm:text-base leading-relaxed font-normal">
              Controle suas metas semanais, veja a progressão de peso em cada exercício e mantenha a consistência sem faltar nenhum dia. É a tecnologia mais avançada conectada diretamente ao seu objetivo.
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
