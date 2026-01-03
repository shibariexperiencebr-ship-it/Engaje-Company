import React, { useState, useEffect } from 'react';
import { Menu, X, Triangle } from 'lucide-react';
import { SITE_NAME, NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full transition-all duration-300 z-50 border-b ${scrolled ? 'bg-bg-deep/90 backdrop-blur-md border-border-light py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo - Placeholder logic included */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <Triangle className="h-6 w-6 text-brand-neon fill-brand-neon rotate-180 group-hover:rotate-0 transition-transform duration-500" />
            <span className="font-bold text-lg text-white tracking-widest uppercase">
              Engaje<span className="text-brand-neon">Company</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              item.isButton ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-6 py-2 border border-brand-neon text-brand-neon text-xs font-bold uppercase tracking-widest hover:bg-brand-neon hover:text-black transition-all duration-300"
                >
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-medium text-text-dim hover:text-white uppercase tracking-widest transition-colors duration-200"
                >
                  {item.label}
                </a>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-brand-neon transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-bg-deep z-40 flex flex-col justify-center items-center space-y-8 animate-fade-in-up md:hidden">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-xl tracking-widest uppercase ${item.isButton ? 'text-brand-neon font-bold' : 'text-white'}`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;