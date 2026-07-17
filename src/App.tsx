import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PillarCard from './components/PillarCard';
import EbookCTA from './components/EbookCTA';
import QuantumSlider from './components/QuantumSlider';
import ContactForm from './components/ContactForm';
import { 
  PILLARS_DATA, 
  HISTORY_DATA, 
  SERVICES_DATA, 
  PACKAGES_DATA, 
  P_SIGNIFICADO_GENERAL, 
  P_SIGNIFICADO_SUB, 
  CONTACT_INFO 
} from './data';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  Infinity as InfinityIcon, 
  Clock, 
  Star 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'personal' | 'business'>('personal');

  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-quantum-obsidian text-white min-h-screen font-sans selection:bg-quantum-gold selection:text-quantum-deep">
      
      {/* Decorative Global Ambient Backdrops */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-quantum-gold/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-10 right-10 w-[600px] h-[600px] bg-white/[0.01] rounded-full blur-[140px] pointer-events-none z-0 border border-white/5" />
      
      {/* Navigation */}
      <Header onNavigate={handleScrollToSection} />

      {/* 1. Hero Section */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden px-4 sm:px-6 lg:px-8 z-10"
      >
        {/* Particle/Symmetrical Sacred Grid Backdrop */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-quantum-obsidian/10 via-quantum-obsidian/95 to-quantum-obsidian pointer-events-none" />
        
        {/* Animated Sacred Geometry Core */}
        <div className="absolute w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full border border-white/10 flex items-center justify-center animate-[spin_40s_linear_infinite] opacity-60">
          <div className="w-[85%] h-[85%] rounded-full border border-dashed border-white/5 flex items-center justify-center animate-[spin_20s_linear_infinite_reverse]">
            <div className="w-[75%] h-[75%] rounded-full border border-white/5 flex items-center justify-center">
              <div className="w-[60%] h-[60%] rounded-full border border-dashed border-white/10" />
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-20 space-y-8">
          
          {/* Main Badge - Montserrat Delgado */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pb-2"
          >
            <span className="font-sans text-[11px] sm:text-xs tracking-[0.25em] text-white/60 font-extralight uppercase block">
              El Tiempo Divino & La Física Cuántica Unidos
            </span>
          </motion.div>

          {/* Majestic Hero Headline */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-extralight text-5xl sm:text-7xl lg:text-8xl tracking-[0.1em] leading-none uppercase"
            >
              <span className="block text-white/95 font-light">KAIROS</span>
              <span className="block bg-gradient-to-r from-white via-quantum-gold to-amber-100 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(208,173,115,0.2)]">
                QUANTUM
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-mono text-[9px] sm:text-xs tracking-[0.4em] text-white/60 uppercase font-light"
            >
              Cábala • Método Yuen • Armonía Cuántica
            </motion.p>
          </div>

          {/* Deep Core Definition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl mx-auto bg-white/[0.03] backdrop-blur-xl border border-white/15 rounded-2xl p-6 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.5)]"
          >
            <p className="font-sans text-base sm:text-lg lg:text-xl text-white/90 font-light italic leading-relaxed">
              "{P_SIGNIFICADO_GENERAL}"
            </p>
          </motion.div>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollToSection('alineador')}
              className="w-full sm:w-auto px-8 py-4 bg-quantum-gold text-quantum-deep font-display text-xs font-bold tracking-widest rounded-full hover:bg-amber-400 transition-all hover:shadow-[0_0_25px_rgba(208,173,115,0.4)] cursor-pointer uppercase"
            >
              OBTENER EBOOK MAESTRO
            </button>
            <button
              onClick={() => handleScrollToSection('servicios')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-quantum-gold/60 text-white font-display text-xs font-bold tracking-widest rounded-full hover:bg-white/5 transition-all cursor-pointer uppercase flex items-center justify-center space-x-2"
            >
              <span>EXPLORAR SERVICIOS</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1.5 opacity-60 hover:opacity-100 transition-opacity">
          <span className="font-mono text-[9px] tracking-widest uppercase text-quantum-gold/80">
            Desplazar para revelar
          </span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-quantum-gold to-transparent" />
        </div>
      </section>

      {/* Full Screen Image Slider Banner */}
      <QuantumSlider onActionClick={handleScrollToSection} />

      {/* 2. Significado Breakdown Section */}
      <section 
        id="significado" 
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-quantum-obsidian to-[#0d0e1b] border-t border-white/10 z-10"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-wide">
              ¿Qué es <span className="text-quantum-gold font-medium">Kairos Quantum</span>?
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              {P_SIGNIFICADO_SUB}
            </p>
          </div>

          {/* Three Pillar Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PILLARS_DATA.map((pillar, idx) => (
              <PillarCard key={pillar.id} pillar={pillar} index={idx} />
            ))}
          </div>

        </div>
      </section>

      {/* 3. Our History Section */}
      <section 
        id="historia" 
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0d0e1b] to-quantum-obsidian border-t border-white/10 z-10 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto relative">
          
          {/* Beautiful 3D background shapes */}
          <div className="absolute -left-16 top-1/4 w-80 h-80 bg-quantum-gold/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Story text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-light text-3xl sm:text-4xl text-white tracking-wide leading-tight">
                {HISTORY_DATA.title}: <span className="text-quantum-gold font-medium">{HISTORY_DATA.subtitle}</span>
              </h2>

              <div className="space-y-4.5 font-sans text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                <p>{HISTORY_DATA.paragraph1}</p>
                <p className="text-white/95 font-normal">{HISTORY_DATA.paragraph2}</p>
                <p>{HISTORY_DATA.paragraph3}</p>
                <p>{HISTORY_DATA.paragraph4}</p>
                <p>{HISTORY_DATA.paragraph5}</p>
              </div>

              <div className="border-l-2 border-quantum-gold pl-4 py-1 mt-6">
                <p className="font-display font-medium text-quantum-gold text-base sm:text-lg tracking-wide uppercase italic">
                  {HISTORY_DATA.tagline}
                </p>
              </div>
            </div>

            {/* Visual / Metaphorical representation of "No-Time / Quantum shift" */}
            <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden flex flex-col justify-between h-full shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-quantum-gold/5 rounded-full blur-2xl" />
              
              <div className="space-y-6 text-center lg:text-left">
                <div className="flex justify-center lg:justify-start">
                  <div className="h-14 w-14 rounded-full bg-quantum-gold/15 border border-quantum-gold/40 flex items-center justify-center text-quantum-gold">
                    <Clock className="h-7 w-7 animate-[spin_60s_linear_infinite]" />
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-light text-white text-lg uppercase tracking-wider">
                    Rompe el Límite de Chronos
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2 font-light leading-relaxed">
                    El tiempo del reloj es una línea artificial. Kairos Quantum opera en el punto cero donde el cambio y la sanación ocurren de forma instantánea.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-4">
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2.5 text-center">
                    <span className="block font-mono text-[10px] text-quantum-gold font-bold">100%</span>
                    <span className="block font-sans text-[8px] text-slate-400 mt-0.5 uppercase">Neutralidad</span>
                  </div>
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2.5 text-center">
                    <span className="block font-mono text-[10px] text-quantum-gold font-bold">0.0s</span>
                    <span className="block font-sans text-[8px] text-slate-400 mt-0.5 uppercase">Borrado</span>
                  </div>
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2.5 text-center">
                    <span className="block font-mono text-[10px] text-quantum-gold font-bold">∞</span>
                    <span className="block font-sans text-[8px] text-slate-400 mt-0.5 uppercase">Potencial</span>
                  </div>
                </div>

                {/* Simulated live visual wave */}
                <div className="pt-4">
                  <div className="flex items-end justify-between h-8 w-full gap-1 px-2 bg-white/[0.02] rounded-lg border border-white/5 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-quantum-gold/5 to-transparent pointer-events-none" />
                    {[35, 65, 45, 90, 55, 30, 75, 40, 85, 60, 25, 50, 80, 45, 70, 95, 35].map((val, i) => (
                      <div
                        key={i}
                        className="bg-quantum-gold/40 hover:bg-quantum-gold transition-colors duration-300 w-full rounded-t-sm"
                        style={{ 
                          height: `${val}%`,
                          animation: `pulse 1.5s ease-in-out infinite`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-[8px] font-mono text-quantum-gold/70 mt-1.5 px-1 uppercase tracking-widest">
                    <span>Onda Caótica</span>
                    <span>Nivelando a Punto Cero</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 4. Elegant Ebook CTA Section (Replaces previous Sintonizador Cuántico) */}
      <EbookCTA />

      {/* 5. Services Offered Section */}
      <section 
        id="servicios" 
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0d0e1b] to-quantum-obsidian border-t border-white/10 z-10"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-wide">
              Nuestros Servicios Profesionales
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Soluciones energéticas y metodológicas altamente disruptivas diseñadas para optimizar la salud, la economía y estructuras corporativas de alta complejidad.
            </p>
          </div>

          {/* Tabs switch (B2C vs B2B) */}
          <div className="flex justify-center">
            <div className="bg-white/[0.03] border border-white/10 p-1.5 rounded-full flex space-x-1 shadow-lg">
              <button
                onClick={() => setActiveTab('personal')}
                className={`px-6 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'personal'
                    ? 'bg-quantum-gold text-quantum-deep shadow-md shadow-quantum-gold/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Servicios Personales (B2C)
              </button>
              <button
                onClick={() => setActiveTab('business')}
                className={`px-6 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTab === 'business'
                    ? 'bg-quantum-gold text-quantum-deep shadow-md shadow-quantum-gold/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Servicios Empresariales (B2B)
              </button>
            </div>
          </div>

          {/* Render Services Lists dynamically */}
          <AnimatePresence mode="wait">
            {SERVICES_DATA.map((category) => {
              const isCatSelected = 
                (activeTab === 'personal' && category.title.includes('Personal')) ||
                (activeTab === 'business' && category.title.includes('Empresarial'));

              if (!isCatSelected) return null;

              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-12"
                >
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="font-display font-bold text-quantum-gold uppercase text-base tracking-widest block">
                      {category.subtitle}
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5">
                    {category.items.map((item, index) => (
                      <div
                        key={item.title}
                        className="bg-white/[0.02] border border-white/10 rounded-xl p-6.5 hover:border-quantum-gold/50 hover:bg-white/[0.05] transition-all duration-400 group flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3.5">
                            <span className="font-mono text-xs text-quantum-gold font-bold">
                              {(index + 1).toString().padStart(2, '0')}
                            </span>
                            <span className="h-px bg-white/10 flex-grow" />
                          </div>

                          <h4 className="font-display font-light text-lg text-white group-hover:text-quantum-gold transition-colors duration-300">
                            {item.title}
                          </h4>
                          <p className="font-sans text-xs text-slate-300 font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-[10px] font-mono text-quantum-gold/70">
                          <Check className="h-3.5 w-3.5 mr-1.5 text-quantum-gold" />
                          <span>ALINEADO CON MÉTODO YUEN & KABBALAH</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Packages and Business models layout */}
          <div className="border-t border-white/10 pt-20 space-y-12">
            <div className="text-center space-y-4">
              <h3 className="font-display font-light text-2xl sm:text-4xl text-white tracking-wide">
                Paquetes y Modelos de Negocios
              </h3>
              <p className="font-sans text-sm text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                Elige el formato que mejor se adapte a tu nivel de requerimientos energéticos. Programas integrales con acompañamiento constante.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {PACKAGES_DATA.map((pkg, idx) => (
                <div
                  key={pkg.title}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-quantum-gold/60 transition-all duration-400 shadow-[0_10px_25px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                >
                  {/* Visual Top Ribbon */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-quantum-gold via-amber-200 to-quantum-gold" />

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-display font-light text-white text-xl tracking-wide group-hover:text-quantum-gold transition-colors duration-300">
                        {pkg.title}
                      </h4>
                    </div>

                    <div className="bg-white/[0.03] rounded-xl p-4 border border-white/5">
                      <p className="font-display font-medium text-lg text-white">
                        {pkg.priceType}
                      </p>
                    </div>

                    <p className="font-sans text-xs text-slate-300 leading-relaxed italic font-light">
                      "{pkg.description}"
                    </p>

                    <ul className="space-y-3.5 pt-3">
                      {pkg.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start space-x-2.5 text-xs">
                          <Check className="h-4 w-4 text-quantum-gold mt-0.5 flex-shrink-0" />
                          <span className="text-slate-200 leading-normal">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <button
                      onClick={() => handleScrollToSection('contacto')}
                      className="w-full py-3 bg-transparent border border-quantum-gold text-quantum-gold font-display text-xs font-bold tracking-widest rounded-xl hover:bg-quantum-gold hover:text-quantum-deep transition-all duration-300 cursor-pointer uppercase"
                    >
                      {pkg.ctaText}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 6. Contact Information & Booking Form Section */}
      <section 
        id="contacto" 
        className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-quantum-obsidian to-[#0d0e1b] border-t border-white/10 z-10"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <h2 className="font-display font-light text-3xl sm:text-5xl text-white tracking-wide">
              Canalización & Soporte Profesional
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
              Resuelve tus dudas o solicita un testeo energético de cortesía escribiendo directamente a nuestras redes y correo.
            </p>
          </div>

          {/* Modular Contact Coordinates and Submission Form */}
          <ContactForm />

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080916] border-t border-white/10 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8 mb-8">
            <div className="flex items-center space-x-3.5 cursor-pointer" onClick={() => handleScrollToSection('hero')}>
              <div className="h-16 w-16 flex items-center justify-center">
                <img
                  src={CONTACT_INFO.logoUrl}
                  alt="Kairos Quantum Logo"
                  className="h-full w-full object-contain filter brightness-0 invert drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wider text-white">
                  KAIROS QUANTUM
                </span>
                <p className="font-mono text-[8px] tracking-[0.25em] text-quantum-gold block uppercase font-light">
                  La velocidad de la neutralidad
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-4">
            <div>
              &copy; {new Date().getFullYear()} Kairos Quantum. Todos los derechos reservados. | Hecho por Legaint Corporation
            </div>
            <div className="flex space-x-4">
              <span className="hover:text-quantum-gold transition-colors">CÁBALA</span>
              <span>•</span>
              <span className="hover:text-quantum-gold transition-colors">MÉTODO YUEN</span>
              <span>•</span>
              <span className="hover:text-quantum-gold transition-colors">ARMONÍA CUÁNTICA</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
