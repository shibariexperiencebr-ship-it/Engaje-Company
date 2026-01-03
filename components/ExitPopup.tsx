import React, { useEffect, useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

const ExitPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Se o mouse sair pelo topo da página (intenção de fechar/mudar aba)
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in-up">
      <div className="bg-bg-card border border-brand-neon max-w-lg w-full p-8 rounded-lg relative shadow-[0_0_50px_rgba(153,255,0,0.2)]">
        
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-text-dim hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6 text-brand-neon">
          <AlertTriangle className="w-8 h-8" />
          <span className="text-sm font-bold uppercase tracking-widest">Espere um momento</span>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">
            Seu concorrente espera que você ignore isso.
        </h3>
        
        <p className="text-text-dim mb-8 leading-relaxed">
            Você está prestes a sair sem descobrir exatamente onde sua vitrine digital está falhando. Não deixe dinheiro na mesa por amadorismo.
        </p>

        <div className="flex flex-col gap-3">
             <a 
                href="https://wa.me/5500000000000?text=Quero%20agendar%20um%20diagnostico%20gratuito" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-brand-neon text-black font-black uppercase text-center tracking-widest hover:bg-white transition-colors rounded-sm"
             >
                Agendar Diagnóstico Rápido
             </a>
             <button 
                onClick={() => setIsVisible(false)}
                className="text-xs text-text-dark hover:text-white underline mt-2"
             >
                Prefiro continuar perdendo vendas
             </button>
        </div>
      </div>
    </div>
  );
};

export default ExitPopup;