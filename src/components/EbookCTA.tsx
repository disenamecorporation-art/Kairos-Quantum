import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Check, Sparkles, BookOpen, Download } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function EbookCTA() {
  const handlePurchase = () => {
    // Elegant redirect or purchase trigger simulator
    const message = "Hola, me interesa adquirir el Ebook Maestro 'KAIROS: El Código de la Neutralidad'.";
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.phones[0].number.replace(/\s+/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section 
      id="alineador" 
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-quantum-obsidian to-[#0d0e1b] border-t border-white/10 z-10 overflow-hidden"
    >
      {/* Decorative Cosmic background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-12 right-12 w-72 h-72 bg-quantum-gold/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Premium 3D Ebook Mockup */}
          <div className="lg:col-span-5 flex justify-center items-center perspective-[1200px]">
            <motion.div
              initial={{ opacity: 0, rotateY: 15, x: -20 }}
              whileInView={{ opacity: 1, rotateY: -12, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ rotateY: -3, scale: 1.03 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-[240px] sm:w-[280px] h-[360px] sm:h-[420px] transition-all duration-500 cursor-pointer [transform-style:preserve-3d] shadow-[20px_35px_60px_-15px_rgba(0,0,0,0.8)] rounded-r-lg group"
            >
              {/* Spine of the book (3D effect) */}
              <div className="absolute top-0 bottom-0 left-0 w-[24px] bg-gradient-to-r from-neutral-950 via-purple-950 to-neutral-900 origin-left [transform:rotateY(-90deg)_translateZ(0px)] shadow-[inset_-3px_0_10px_rgba(0,0,0,0.8)] flex flex-col justify-between py-6 text-center text-white select-none">
                <div className="font-sans text-[7px] tracking-[0.25em] rotate-180 [writing-mode:vertical-rl] text-quantum-gold/70">
                  KAIROS QUANTUM
                </div>
                <div className="font-sans text-[8px] tracking-[0.3em] font-light rotate-180 [writing-mode:vertical-rl]">
                  EL CÓDIGO DE LA NEUTRALIDAD
                </div>
                <div className="font-sans text-[6px] tracking-widest rotate-180 [writing-mode:vertical-rl] text-white/50">
                  2026
                </div>
              </div>

              {/* Book Front Cover */}
              <div className="absolute inset-0 w-full h-full rounded-r-lg bg-gradient-to-br from-[#121330] via-[#1a0f35] to-[#080916] border-r border-y border-white/15 overflow-hidden flex flex-col justify-between p-6 sm:p-8 z-10 select-none">
                
                {/* Book design elements */}
                <div className="absolute inset-4 border border-white/5 rounded-md pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-quantum-gold via-amber-200 to-quantum-gold" />
                
                {/* Title and Badge */}
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center space-x-1.5 opacity-80">
                    <Sparkles className="h-3 w-3 text-quantum-gold" />
                    <span className="font-sans text-[7px] tracking-[0.3em] text-quantum-gold font-light uppercase">
                      MANUAL DE INFLUENCIA
                    </span>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-light text-2xl sm:text-3xl text-white tracking-[0.1em] uppercase leading-none">
                      KAIROS
                    </h3>
                    <p className="font-sans font-extralight text-[9px] text-slate-400 tracking-[0.2em] uppercase">
                      El Código de la Neutralidad
                    </p>
                  </div>
                </div>

                {/* Cover Center Illustration: Sacred Geometry SVG or Minimalist Gold Design */}
                <div className="flex justify-center items-center my-4 relative z-10">
                  <div className="relative h-20 w-20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-quantum-gold/30 animate-spin-slow" />
                    <div className="absolute inset-2 rounded-full border border-white/10" />
                    <img
                      src={CONTACT_INFO.logoUrl}
                      alt="Kairos Quantum Logo"
                      className="h-10 w-10 object-contain filter brightness-0 invert opacity-90 drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Cover Footer */}
                <div className="pt-4 relative z-10 text-center">
                  <p className="font-sans font-light text-[8px] text-white/90 tracking-[0.15em] uppercase">
                    MÉTODO YUEN & CÁBALA INTEGRADOS
                  </p>
                  <p className="font-sans text-[6px] text-quantum-gold/80 tracking-widest uppercase mt-1">
                    BORRADO INSTANTÁNEO DE DEBILIDADES
                  </p>
                </div>
              </div>

              {/* Book Pages Thickness effect */}
              <div className="absolute top-1 bottom-1 right-0 w-[12px] bg-neutral-200 rounded-r-sm [transform:rotateY(90deg)_translateZ(268px)] shadow-[inset_2px_0_5px_rgba(0,0,0,0.2)]"
                   style={{
                     backgroundImage: 'linear-gradient(to right, #e5e5e5 0%, #ffffff 10%, #e5e5e5 20%, #ffffff 30%, #e5e5e5 40%, #ffffff 50%, #e5e5e5 60%, #ffffff 70%, #e5e5e5 80%, #ffffff 90%, #e5e5e5 100%)'
                   }} 
              />
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Elegant Copy & Buy Button */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Header */}
            <div className="space-y-4">
              <h2 className="font-sans font-extralight text-3xl sm:text-4xl lg:text-5xl text-white tracking-[0.1em] leading-tight uppercase">
                El Código de la Neutralidad
              </h2>
              
              <p className="font-sans text-sm sm:text-base text-slate-300 font-extralight leading-relaxed max-w-xl">
                Un manual práctico y preciso diseñado para quienes desean dominar la velocidad de la neutralidad. Aprende a reprogramar tu campo vibracional, liberar memorias limitantes y activar el flujo de abundancia material y espiritual en segundos.
              </p>
            </div>

            {/* List of features/chapters */}
            <div className="space-y-3.5 py-6 max-w-xl">
              {[
                { label: "MÉTODO YUEN INTEGRADO", desc: "Protocolo exacto paso a paso para neutralizar dolores físicos y bloqueos psíquicos." },
                { label: "EL ÁRBOL DE LA VIDA", desc: "Comprensión matemática y espiritual del Tikún (corrección de tu alma) en la Cábala." },
                { label: "BORRADOR COHERENTE", desc: "Cómo reprogramar tus sistemas biológicos y energéticos a nivel celular." },
                { label: "PRÁCTICA INMEDIATA", desc: "Incluye plantillas de testeo energético de cortesía y decretos de sintonización." }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="mt-0.5 p-1 bg-quantum-gold/10 border border-quantum-gold/30 rounded-full text-quantum-gold">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-light text-xs text-white tracking-widest uppercase">
                      {item.label}
                    </h4>
                    <p className="font-sans font-extralight text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Purchase Pricing & Elegant Cart Button */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 pt-2">
              <div>
                <span className="font-sans text-[10px] tracking-[0.2em] text-slate-400 uppercase font-light">
                  VALOR DE SINTONIZACIÓN
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="font-sans font-extralight text-3xl sm:text-4xl text-white tracking-tight">
                    $37
                  </span>
                  <span className="font-sans font-extralight text-sm text-slate-400">
                    USD
                  </span>
                  <span className="font-sans text-xs text-slate-500 line-through pl-1 font-extralight">
                    $89 USD
                  </span>
                </div>
              </div>

              {/* Impressive Purchase Button */}
              <div className="flex-grow max-w-xs">
                <motion.button
                  onClick={handlePurchase}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full py-4 bg-transparent border border-white/20 hover:border-quantum-gold/60 rounded-full text-white font-sans text-xs font-light tracking-[0.3em] uppercase overflow-hidden cursor-pointer shadow-[0_4px_25px_rgba(0,0,0,0.3)] transition-all duration-300"
                >
                  {/* Glowing hover background */}
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-950/40 via-fuchsia-950/30 to-quantum-deep/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Animated border bottom */}
                  <span className="absolute bottom-0 left-0 h-[2px] bg-quantum-gold w-0 group-hover:w-full transition-all duration-500 ease-out" />

                  <span className="relative z-10 flex items-center justify-center space-x-2.5">
                    <ShoppingCart className="h-4 w-4 text-quantum-gold group-hover:scale-110 transition-transform duration-300" />
                    <span>COMPRAR AHORA</span>
                  </span>
                </motion.button>
              </div>
            </div>

            {/* Extra Info note */}
            <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-sans font-extralight">
              <Download className="h-3.5 w-3.5 text-quantum-gold/60" />
              <span>Formatos PDF & EPUB disponibles para descarga inmediata.</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
