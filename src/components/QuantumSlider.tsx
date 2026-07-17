import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://i.postimg.cc/pXZ96ncR/11695034-10206552388035648-3876151953285757565-n.jpg',
    title: 'EXPANSIÓN COHERENTE',
    description: 'Sintoniza tu vibración con el pulso cósmico del campo unificado.'
  },
  {
    image: 'https://i.postimg.cc/5N3HRFK1/11695034-10206552388035648-3876151953285757565-n-(1).jpg',
    title: 'NEUTRALIDAD ABSOLUTA',
    description: 'Borra de inmediato las debilidades del pasado y expande tu potencial infinito.'
  },
  {
    image: 'https://i.postimg.cc/gkDwT6tP/12240884-975395759173053-4052400444520071692-o.jpg',
    title: 'EL DESPERTAR DE KAIROS',
    description: 'Trasciende las líneas temporales de Chronos y habita el instante divino.'
  },
  {
    image: 'https://i.postimg.cc/kggV3XzL/12768118-1577772069114413-8556891871063190357-o.jpg',
    title: 'GEOMETRÍA SAGRADA',
    description: 'Estructuras sutiles alineadas con la sabiduría eterna de la Cábala.'
  },
  {
    image: 'https://i.postimg.cc/XYYZS7mm/857677-582456631800303-1739319594-o.jpg',
    title: 'SINTONIZACIÓN CUÁNTICA',
    description: 'La materia responde a la frecuencia de tu coherencia interior.'
  },
  {
    image: 'https://i.postimg.cc/CxxZTLXt/919066-582466505132649-2056427401-o.jpg',
    title: 'EL SALTO INSTANTÁNEO',
    description: 'Restablece el orden perfecto de tu ser a la velocidad de la neutralidad.'
  }
];

interface QuantumSliderProps {
  onActionClick: (sectionId: string) => void;
}

export default function QuantumSlider({ onActionClick }: QuantumSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <section 
      id="coherencia-visual"
      className="relative h-[90vh] sm:h-screen w-full overflow-hidden bg-quantum-obsidian z-10 flex items-center justify-center border-t border-b border-white/5"
    >
      {/* Slide Images Container */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={SLIDES[currentIndex].image}
              alt={SLIDES[currentIndex].title}
              className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.05]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Layer Overlay (Degradadito Morado de Capa - Cinematic Purple overlay) */}
      <div className="absolute inset-0 bg-gradient-to-t from-quantum-obsidian via-[#170e30]/80 to-quantum-obsidian/75 mix-blend-multiply z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-quantum-obsidian/50 via-transparent to-quantum-obsidian/50 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-quantum-obsidian/90 z-10 pointer-events-none" />

      {/* Animated Floating Geometric Elements */}
      <div className="absolute inset-0 z-10 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-fuchsia-500/10 blur-[100px] animate-pulse [animation-delay:2s]" />
      </div>

      {/* Text & Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* Tiny Pre-title */}
            <div className="flex items-center justify-center space-x-2">
              <Sparkles className="h-4 w-4 text-quantum-gold animate-pulse" />
              <span className="font-sans text-[10px] sm:text-xs tracking-[0.3em] text-quantum-gold font-light uppercase">
                CAMPOS DE COHERENCIA MULTIDIMENSIONAL
              </span>
            </div>

            {/* Slide title in thin, elegant Montserrat style */}
            <h2 className="font-sans font-extralight text-3xl sm:text-5xl lg:text-7xl tracking-[0.18em] leading-tight text-white uppercase max-w-4xl mx-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
              {SLIDES[currentIndex].title}
            </h2>

            {/* Slide description in thin Montserrat style */}
            <p className="font-sans font-light text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-extralight drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              {SLIDES[currentIndex].description}
            </p>

            {/* Super elegant animated button */}
            <div className="pt-6">
              <motion.button
                onClick={() => onActionClick('alineador')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative px-8 py-3.5 bg-transparent border border-white/20 hover:border-quantum-gold/50 rounded-full text-white font-sans text-xs font-semibold tracking-[0.25em] uppercase overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300"
              >
                {/* Glowing hover background */}
                <span className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-fuchsia-900/30 to-quantum-deep/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Animated progress bar indicator at bottom of button */}
                <span className="absolute bottom-0 left-0 h-[2px] bg-quantum-gold w-0 group-hover:w-full transition-all duration-500 ease-out" />

                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>EXPANDIR COHERENCIA</span>
                  <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300 text-quantum-gold" />
                </span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slide Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full border border-white/10 bg-quantum-obsidian/30 hover:bg-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all cursor-pointer hidden sm:block shadow-lg"
        aria-label="Anterior diapositiva"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full border border-white/10 bg-quantum-obsidian/30 hover:bg-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all cursor-pointer hidden sm:block shadow-lg"
        aria-label="Siguiente diapositiva"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Progress Dots / Nav */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-3 bg-quantum-obsidian/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              index === currentIndex ? 'w-6 bg-quantum-gold' : 'w-1.5 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Ir a la diapositiva ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
