import React from 'react';
import { FAQ_ITEMS } from '../constants';

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-24 bg-bg-deep border-t border-border-light">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-12 tracking-tight uppercase border-l-4 border-brand-neon pl-4">
          Dúvidas Frequentes
        </h2>

        <div className="space-y-6">
          {FAQ_ITEMS.map((item, index) => (
            <div key={index} className="bg-bg-card border border-border-light p-6 md:p-8 rounded-sm hover:border-border-hover transition-colors">
              <h3 className="text-white font-bold text-lg mb-3 flex items-start gap-3">
                <span className="text-brand-neon font-mono text-sm mt-1">0{index + 1}.</span>
                {item.question}
              </h3>
              <p className="text-text-dim text-sm leading-relaxed pl-8 md:pl-9">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;