import React from 'react';
import { SOCIAL_LINKS, SITE_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-bg-card border-t border-border-light py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            
            {/* Col 1 */}
            <div>
                <h3 className="text-white font-bold text-lg mb-4">
                    Engaje<span className="text-brand-neon">Company</span>
                </h3>
                <p className="text-text-dim text-sm leading-relaxed max-w-xs">
                    Consultoria de Arquitetura Comercial Digital. Construímos a autoridade que o seu negócio já tem no mundo real.
                </p>
            </div>

            {/* Col 2 */}
            <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Soberania Regional</h4>
                <p className="text-text-dim text-xs leading-relaxed max-w-xs">
                    Reserva de vaga por Exclusividade Territorial. Apenas 1 empresa por setor num raio de 3km.
                </p>
                <div className="flex space-x-4 mt-6">
                    {SOCIAL_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                        <a
                        key={item.platform}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-dim hover:text-brand-neon transition-colors"
                        aria-label={item.platform}
                        >
                        <Icon className="h-5 w-5" />
                        </a>
                    );
                    })}
                </div>
            </div>

            {/* Col 3 */}
            <div className="md:text-right">
                <a href="#hero" className="text-brand-neon text-xs font-bold uppercase tracking-[0.2em] hover:text-white transition-colors">
                    Voltar ao topo ↑
                </a>
                <p className="text-text-dark text-[10px] mt-8 font-mono">
                    © {new Date().getFullYear()} {SITE_NAME}.<br />Todos os direitos reservados.
                </p>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;