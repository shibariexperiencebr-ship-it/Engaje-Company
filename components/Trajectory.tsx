import React from 'react';
import { STEPS } from '../constants';

const Trajectory: React.FC = () => {
  return (
    <section id="trilha" className="py-24 bg-bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-20 tracking-widest uppercase">
          Nossa Trilha de <span className="text-brand-neon">Autoridade</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <div key={step.step} className="relative bg-bg-deep border-l-2 border-brand-neon p-8 hover:bg-bg-card transition-colors duration-300 group">
              <div className="absolute top-4 right-4 text-bg-surface text-4xl font-black opacity-50 select-none group-hover:text-border-light transition-colors">
                  {step.step}
              </div>
              <h4 className="text-brand-neon font-bold text-sm uppercase tracking-wide mb-4 pr-6">
                {step.title}
              </h4>
              <p className="text-text-dim text-sm leading-relaxed mb-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trajectory;