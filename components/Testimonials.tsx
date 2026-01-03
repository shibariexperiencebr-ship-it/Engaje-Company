import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-24 bg-bg-surface border-t border-border-light">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-3xl font-bold text-white mb-16 tracking-tight">
          O que dizem os <span className="text-brand-neon">Líderes</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <div key={index} className="bg-bg-card p-8 border border-border-light rounded-sm relative hover:border-brand-dim transition-all">
               <Quote className="text-brand-neon opacity-20 w-10 h-10 mb-6" />
               <p className="text-text-dim text-sm italic mb-8 leading-relaxed">
                 "{item.content}"
               </p>
               <div className="flex items-center gap-4 border-t border-border-light pt-6">
                  {/* 
                    SEO IMAGEM AVATAR:
                    Path: assets/img/avatar-cliente-{index}.webp
                    Size: 100x100px
                  */}
                  <div className="w-10 h-10 bg-border-light rounded-full flex-shrink-0"></div>
                  <div>
                      <p className="text-white font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-brand-neon uppercase tracking-wide">{item.role}</p>
                      <p className="text-xs text-text-dark">{item.company}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;