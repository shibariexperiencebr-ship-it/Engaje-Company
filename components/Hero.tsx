import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden bg-radial-hero">
      
      {/* 
         SEO IMAGEM LOGO:
         Path: assets/img/engaje-company-logo-header.webp
         Alt: Logo Engaje Company - Consultoria de Arquitetura Digital
         Size: Recomendado 300x100px ou 600x200px (Retina)
         Weight: < 50kb
      */}
      <div className="mb-12 relative group cursor-default">
         <div className="w-32 h-32 md:w-40 md:h-40 border border-border-light rounded-full flex items-center justify-center bg-bg-card hover:border-brand-neon transition-colors duration-500 mx-auto">
             <div className="text-center">
                 <span className="block text-[10px] text-text-dark font-mono mb-2">LOGO</span>
                 <div className="w-16 h-16 bg-white/5 rounded-full mx-auto flex items-center justify-center text-brand-neon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                 </div>
             </div>
         </div>
      </div>

      <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-[1.1] max-w-5xl mx-auto">
        Sua empresa é Líder no Mundo Real, <br />
        mas parece <span className="text-brand-neon">Amadora no Digital?</span>
      </h1>
      
      <p className="text-lg sm:text-xl text-text-dim max-w-2xl mx-auto mb-12 font-light leading-relaxed">
        Seja a primeira escolha de quem realmente quer seu produto e receba até <span className="text-white font-medium">126% mais chamadas</span> de clientes em potencial.
      </p>

      <a href="#investimento" className="group inline-flex items-center px-10 py-5 bg-brand-neon text-black text-sm font-black uppercase tracking-widest hover:bg-white transition-all duration-300 transform hover:scale-105 rounded-sm">
        Consultoria para minha empresa
        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </a>

      <div className="mt-16 text-[10px] sm:text-xs tracking-[0.2em] text-text-dark font-mono font-bold uppercase">
        — Exclusividade Territorial Garantida —
      </div>
      
    </section>
  );
};

export default Hero;