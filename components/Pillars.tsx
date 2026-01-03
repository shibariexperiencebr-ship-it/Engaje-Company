import React from 'react';
import { PILLARS } from '../constants';

const Pillars: React.FC = () => {
  return (
    <section id="pilares" className="py-24 bg-bg-deep border-t border-border-light">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-20 pl-6 border-l-2 border-brand-neon">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight tracking-tight">
            Sua competência real, <br />
            <span className="text-brand-neon">amada por quem te pesquisa.</span>
          </h2>
          <p className="text-text-dim max-w-2xl text-lg font-light">
            Diferente das agências que vendem "postzinhos" inúteis, a Engaje aplica uma reforma estrutural baseada em processos industriais e IA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <div key={pillar.id} className="bg-bg-card border border-border-light p-8 md:p-10 hover:border-brand-neon transition-colors duration-500 group flex flex-col h-full">
              <div className="font-mono text-brand-neon text-xs mb-6 tracking-widest">{pillar.id}</div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-brand-neon mb-6 opacity-80 uppercase tracking-wide text-[10px]">{pillar.subtitle}</p>
              
              <p className="text-text-dim text-sm leading-relaxed mb-8 flex-grow">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pillars;