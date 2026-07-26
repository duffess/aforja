import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MatriculaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MatriculaModal: React.FC<MatriculaModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Musculação & Hipertrofia');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger Celebration Confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#F07528', '#FFFFFF', '#050505'],
    });

    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#141418] border border-[#232328] rounded-2xl p-6 sm:p-8 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 text-[#A1A1AA] hover:text-white p-2 bg-transparent border-none cursor-pointer"
        >
          <X size={24} />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold tracking-widest text-[#F07528] uppercase mb-1 block">
                Passe Grátis 3 Dias
              </span>
              <h3 className="font-heading text-3xl text-white tracking-wider">
                GARANTA SUA MATRÍCULA
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-1">
                Preencha os dados abaixo e receba seu passe de acesso VIP no WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome completo"
                  className="w-full bg-[#070709] border border-[#232328] focus:border-[#F07528] rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  WhatsApp com DDD
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(21) 99999-9999"
                  className="w-full bg-[#070709] border border-[#232328] focus:border-[#F07528] rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#A1A1AA] uppercase tracking-wider mb-2">
                  Seu Objetivo Principal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-[#070709] border border-[#232328] focus:border-[#F07528] rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors cursor-pointer"
                >
                  <option>Musculação & Hipertrofia</option>
                  <option>Perda de Peso & Definção</option>
                  <option>Condicionamento Físico</option>
                  <option>Crossfit / Treino Funcional</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-center py-4 text-base mt-2"
              >
                CONFIRMAR E GERAR PASSE
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 flex flex-col items-center">
            <CheckCircle2 className="w-16 h-16 text-[#F07528] mb-4 animate-bounce" />
            <h3 className="font-heading text-3xl text-white tracking-wider mb-2">
              PASSE GERADO COM SUCESSO!
            </h3>
            <p className="text-[#A1A1AA] text-sm max-w-sm mb-6">
              Parabéns, <span className="text-white font-semibold">{name}</span>! Nosso consultor entrará em contato pelo WhatsApp no número <span className="text-[#F07528] font-semibold">{phone}</span> para liberar seu acesso de 3 dias grátis.
            </p>
            <button onClick={handleReset} className="btn-primary py-3 px-8">
              CONCLUÍDO
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
