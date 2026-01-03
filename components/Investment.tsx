import React from 'react';
import { Check } from 'lucide-react';

const Investment: React.FC = () => {
  return (
    <section id="investimento" className="py-24 bg-bg-deep border-t border-border-light">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            O Investimento para <span className="text-brand-neon">Dominar sua Região</span>
            </h2>
            <div className="inline-block px-4 py-2 border border-border-light rounded bg-bg-card">
                <p className="text-text-dim text-sm">
                    <span className="text-brand-neon font-bold mr-2">Lead de Valor:</span>
                    Uma consultoria de branding cobraria R$ 6.000,00 apenas por um PDF.
                </p>
            </div>
        </div>

        <div className="bg-gradient-to-br from-bg-surface to-bg-deep border border-border-light rounded-2xl p-8 md:p-12 text-center relative overflow-hidden group hover:border-brand-neon transition-all duration-500">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-brand-neon shadow-[0_0_50px_rgba(153,255,0,0.5)]"></div>

            <p className="text-text-dim italic mb-10 text-lg font-light max-w-2xl mx-auto">
                "O valor deste contrato é menor do que o lucro de uma única venda que você perde hoje por parecer amador"
            </p>

            <div className="mb-4 flex items-center justify-center gap-2 items-baseline text-white">
                <span className="text-2xl font-light text-text-dark">R$</span>
                <span className="text-6xl md:text-7xl font-black tracking-tighter text-brand-neon">2.500</span>
                <span className="text-xl text-text-dim">/mês</span>
            </div>
            
            <p className="text-xs text-text-dark font-mono uppercase tracking-widest mb-10">
                (Ciclo de 90 dias - Gestão de Posicionamento)
            </p>

            {/* Link blindado */}
            <a 
                href="https://wa.me/5500000000000" 
                target="_blank" 
                rel="noopener noreferrer" 
                id="contato-investimento" 
                className="inline-block w-full md:w-auto px-12 py-4 bg-brand-neon text-black font-black uppercase tracking-widest hover:bg-white transition-all duration-300 rounded-sm mb-8"
            >
                Iniciar Contrato Agora
            </a>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-lg mx-auto text-sm text-text-dim">
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-neon" />
                    <span>Engenharia de Execução</span>
                </div>
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-neon" />
                    <span>Exclusividade Territorial</span>
                </div>
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-neon" />
                    <span>Relatórios Semanais</span>
                </div>
                <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-brand-neon" />
                    <span>Suporte Consultivo</span>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Investment;