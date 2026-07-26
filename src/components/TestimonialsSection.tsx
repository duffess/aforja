import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const [counter3, setCounter3] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter Animation
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(
            {},
            {
              duration: 2,
              ease: 'power2.out',
              onUpdate: function () {
                const prog = this.progress();
                setCounter1(Math.floor(prog * 2000));
                setCounter2(parseFloat((prog * 4.9).toFixed(1)));
                setCounter3(Math.floor(prog * 92));
              },
            }
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      initials: 'CA',
      name: 'CARLOS ALBERTO',
      role: 'Instrutor de Treino',
      text: 'A Fábrica CT mudou minha rotina. Equipamentos de primeira linha, ambiente focado e pessoal que realmente entende de treino. Esse é meu lugar.',
    },
    {
      initials: 'JS',
      name: 'JULIANA SILVA',
      role: 'Personal Trainer',
      text: 'Treinei em várias academias, mas a estrutura aqui é incomparável. Clientes chegam e sentem a diferença na primeira aula. Qualidade pura.',
    },
    {
      initials: 'RM',
      name: 'ROBERTO MENDES',
      role: 'Aluno',
      text: 'Comecei do zero e em 3 meses já tenho resultados visíveis. A metodologia funciona porque é séria. Sem papo furado, só trabalho duro.',
    },
    {
      initials: 'AC',
      name: 'ANDRESSA COSTA',
      role: 'Aluna Premium',
      text: 'O atendimento personalizado é sensacional. Sinto que importam com meu progresso, não só com a mensalidade. Isso faz toda a diferença.',
    },
    {
      initials: 'TO',
      name: 'THIAGO OLIVEIRA',
      role: 'Atleta Competidor',
      text: 'Para quem é sério com musculação, essa é a única opção em Campo Grande. Tudo que preciso: peso, conhecimento e gente do nível.',
    },
    {
      initials: 'MR',
      name: 'MARIANA ROCHA',
      role: 'Aluna',
      text: 'Ambiente masculino mas super acolhedor. Treinadores preparados, equipamentos novos, higiene impecável. Super recomendo!',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-[#070709] border-t border-[#232328] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Title Header */}
        <div className="text-center max-w-3xl mb-16">
          <span className="text-xs font-bold tracking-widest text-[#F07528] uppercase mb-2 block">
            Prova Social
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-wider leading-tight mb-4">
            QUEM JÁ <span className="text-[#F07528]">TRANSFORMOU</span>
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg">
            Histórias reais de pessoas que saíram da frente do espelho e entraram na fábrica.
          </p>
        </div>

        {/* 6 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-20">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#141418] border border-[#232328] p-6 flex flex-col justify-between hover:border-[#F07528]/50 transition-all duration-300 shadow-md"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4 text-[#F07528]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#F07528" stroke="none" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-[#A1A1AA] leading-relaxed italic mb-6">
                  "{t.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#232328]">
                <div className="w-10 h-10 rounded-md bg-[#070709] border border-[#232328] flex items-center justify-center font-heading text-sm text-[#F07528]">
                  {t.initials}
                </div>
                <div className="flex flex-col">
                  <span className="font-heading text-sm text-white tracking-wide">
                    {t.name}
                  </span>
                  <span className="text-xs text-[#66666E]">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Animated Stats Counter Bar */}
        <div
          ref={statsRef}
          className="w-full max-w-4xl bg-[#141418] border border-[#232328] rounded-2xl p-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center"
        >
          <div className="flex flex-col items-center">
            <span className="font-heading text-5xl sm:text-6xl text-white tracking-wider mb-1">
              {counter1}+
            </span>
            <span className="text-xs text-[#A1A1AA] uppercase tracking-widest font-semibold">
              ALUNOS ATIVOS
            </span>
          </div>

          <div className="flex flex-col items-center sm:border-x sm:border-[#232328]">
            <span className="font-heading text-5xl sm:text-6xl text-white tracking-wider mb-1">
              {counter2}
            </span>
            <span className="text-xs text-[#A1A1AA] uppercase tracking-widest font-semibold">
              AVALIAÇÃO MÉDIA
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-heading text-5xl sm:text-6xl text-white tracking-wider mb-1">
              {counter3}%
            </span>
            <span className="text-xs text-[#A1A1AA] uppercase tracking-widest font-semibold">
              TAXA DE RETENÇÃO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
