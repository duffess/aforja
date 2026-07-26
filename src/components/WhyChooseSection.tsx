import React, { useEffect, useRef } from 'react';
import { Dumbbell, MapPin, Users, Zap, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WhyChooseProps {
  onOpenModal: () => void;
}

export const WhyChooseSection: React.FC<WhyChooseProps> = ({ onOpenModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        const cards = cardsRef.current.children;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const items = [
    {
      icon: <Dumbbell className="w-8 h-8 text-[#F07528]" />,
      title: 'EQUIPAMENTOS PESADOS',
      desc: 'Infraestrutura de primeira linha com pesos e máquinas importadas para treino de alta performance.',
    },
    {
      icon: <MapPin className="w-8 h-8 text-[#F07528]" />,
      title: 'LOCALIZAÇÃO ESTRATÉGICA',
      desc: 'No coração de Campo Grande - RJ. Acesso fácil e mobilidade perfeita para seu treino diário.',
    },
    {
      icon: <Users className="w-8 h-8 text-[#F07528]" />,
      title: 'COMUNIDADE HARDCORE',
      desc: 'Ambiente focado em gente séria. Sem falatório. Aqui você encontra pessoas com o mesmo propósito.',
    },
    {
      icon: <Zap className="w-8 h-8 text-[#F07528]" />,
      title: 'METODOLOGIA PROVADA',
      desc: 'Treinadores certificados e metodologia testada que entrega resultados reais e duráveis.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="diferenciais"
      className="py-24 bg-[#000] border-t border-[#232328] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        {/* Title Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold tracking-widest text-[#F07528] uppercase mb-2 block">
            Diferenciais Exclusivos
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-wider leading-tight mb-4">
            POR QUE ESCOLHER{' '}
            <span className="text-[#F07528]">FÁBRICA CT CAMPO GRANDE</span>
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg">
            Uma academia construída para quem não aceita mediocridade. Ferramentas pesadas, ambiente focado, comunidade que acredita em trabalho duro.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-16 text-left"
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#000] border border-[#232328] p-8 flex flex-col justify-between hover:border-[#F07528]/50 hover:-translate-y-1 transition-all duration-300 shadow-lg group"
            >
              <div>
                <div className="w-14 h-14 bg-[#070709] border border-[#232328] group-hover:border-[#F07528] flex items-center justify-center mb-6 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-heading text-xl text-white tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Banner Box */}
        <div className="bg-[#141418] border border-[#232328] rounded-2xl p-8 sm:p-10 w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center sm:text-left">
            <span className="text-xs text-[#66666E] uppercase font-semibold tracking-widest block mb-1">
              Pronto para sua transformação?
            </span>
            <h4 className="font-heading text-2xl sm:text-3xl text-white tracking-wider">
              GARANTA SEU PASSE EXPERIMENTAL
            </h4>
          </div>
          <button
            onClick={onOpenModal}
            className="btn-primary text-base py-3.5 px-8 whitespace-nowrap group"
          >
            QUERO COMEÇAR
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
