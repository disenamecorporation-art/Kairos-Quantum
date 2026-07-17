import React, { useState, useEffect } from 'react';
import { Menu, X, Radio, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_INFO } from '../data';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '¿Qué significa?', id: 'significado' },
    { label: 'Nuestra Historia', id: 'historia' },
    { label: 'Servicios', id: 'servicios' },
    { label: 'Ebook Maestro', id: 'alineador' },
    { label: 'Contacto', id: 'contacto' }
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/[0.04] backdrop-blur-xl border-b border-white/10 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div 
            onClick={() => handleItemClick('hero')} 
            className="flex items-center cursor-pointer group"
          >
            <div className="relative h-24 w-24 sm:h-28 sm:w-28 flex items-center justify-center transition-all duration-500 group-hover:scale-105">
              <img
                src={CONTACT_INFO.logoUrl}
                alt="Kairos Quantum Logo"
                className="h-full w-full object-contain filter brightness-0 invert drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="relative px-4 py-2 font-display text-sm font-light text-white/90 hover:text-white transition-all duration-300 cursor-pointer group"
              >
                <span className="tracking-wide">{item.label}</span>
                <span className="absolute bottom-1 left-4 right-4 h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </button>
            ))}
          </nav>

          {/* CTA & Status Badge */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1 font-mono text-[9px] text-white/90">
              <span className="relative flex h-1.5 w-1.5 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-quantum-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-quantum-gold"></span>
              </span>
              CAMPO COHERENTE ACTIVO
            </div>
            
            <button
              onClick={() => handleItemClick('alineador')}
              className="relative px-5 py-2 rounded-full overflow-hidden border border-white/30 bg-white/10 text-white font-display text-xs font-medium tracking-widest hover:text-quantum-deep transition-colors duration-500 cursor-pointer group"
            >
              <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10 flex items-center space-x-1">
                <span>OBTENER EBOOK</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white/80 hover:text-white hover:bg-white/5 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-quantum-obsidian/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="block w-full px-4 py-3 font-display text-sm font-light text-white/95 hover:text-white hover:bg-white/5 rounded-md transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4 flex flex-col items-center space-y-3">
                <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1 font-mono text-[9px] text-white">
                  <span className="relative flex h-1.5 w-1.5 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-quantum-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-quantum-gold"></span>
                  </span>
                  CAMPO COHERENTE ONLINE
                </div>
                <button
                  onClick={() => handleItemClick('alineador')}
                  className="w-full py-3 bg-white text-quantum-deep font-display text-xs font-semibold tracking-wider rounded-full hover:bg-white/90 transition-colors"
                >
                  OBTENER EBOOK
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
