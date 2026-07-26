import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'QUAL É O HORÁRIO DE FUNCIONAMENTO DA FÁBRICA CT?',
      a: 'Funcionamos de segunda a quinta das 6h às 22h, sexta das 6h às 21h, sábado das 8h às 18h e domingo das 8h às 14h. Membros VIP possuem credencial para acesso expandido.',
    },
    {
      q: 'PRECISO TER EXPERIÊNCIA PRÉVIA COM MUSCULAÇÃO?',
      a: 'De forma alguma! Nossos treinadores orientam você desde o primeiro dia, montando uma ficha personalizada para o seu nível atual e corrigindo sua execução.',
    },
    {
      q: 'QUAIS SÃO AS MODALIDADES DE MATRÍCULA?',
      a: 'Trabalhamos com planos Mensal, Trimestral, Semestral e Anual com condições exclusivas, além de passe livre diário para visitantes.',
    },
    {
      q: 'A ACADEMIA POSSUI ESTACIONAMENTO?',
      a: 'Sim, contamos com espaço de estacionamento privativo e monitorado por câmeras para total conveniência dos nossos alunos.',
    },
    {
      q: 'POSSO LEVAR UM ACOMPANHANTE PARA CONHECER A ACADEMIA?',
      a: 'Com certeza! Todo membro ativo tem direito a convites mensais para trazer um acompanhante e treinar junto.',
    },
    {
      q: 'VOCÊS OFERECEM SUPLEMENTAÇÃO E NUTRIÇÃO?',
      a: 'Sim! Possuímos parceria com loja de suplementação na própria unidade e indicação para consulta com nutricionistas esportivos credenciados.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/5521999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Fábrica%20de%20Monstros!',
      '_blank'
    );
  };

  return (
    <section id="faq" className="py-24 bg-[#000] border-t border-[#232328] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#F07528] uppercase mb-2 block">
            Esclarecimentos
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white tracking-wider leading-tight mb-4">
            DÚVIDAS <span className="text-[#F07528]">FREQUENTES</span>
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg">
            Temos as respostas que você procura. Se sua dúvida não estiver aqui, entre em contato direto.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 mb-16">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#141418] border border-[#232328] rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left bg-transparent border-none cursor-pointer group"
                >
                  <span className="font-heading text-lg sm:text-xl text-white tracking-wide group-hover:text-[#F07528] transition-colors pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A1A1AA] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 text-[#F07528]' : ''
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#A1A1AA] leading-relaxed border-t border-[#232328]/50 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Banner */}
        <div className="bg-[#141418] border border-[#232328] rounded-2xl p-8 text-center flex flex-col items-center gap-4">
          <span className="text-xs text-[#66666E] uppercase font-semibold tracking-widest">
            Ainda tem dúvidas?
          </span>
          <button
            onClick={handleWhatsApp}
            className="btn-outline text-base py-3.5 px-8 inline-flex items-center gap-3 group"
          >
            FALE CONOSCO NO WHATSAPP
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
