import React, { useState } from 'react';
import { PillarInfo } from '../types';
import { motion } from 'motion/react';
import { Compass, Zap, HelpCircle, Activity, Globe, Sun, ArrowDownRight, Anchor } from 'lucide-react';

interface PillarCardProps {
  key?: React.Key;
  pillar: PillarInfo;
  index: number;
}

export default function PillarCard({ pillar, index }: PillarCardProps) {
  const [hovered, setHovered] = useState(false);

  // Match icon by pillar ID
  const getPillarIcon = (id: string) => {
    switch (id) {
      case 'kabbalah':
        return <Compass className="h-8 w-8 text-quantum-gold" />;
      case 'yuen':
        return <Activity className="h-8 w-8 text-quantum-gold" />;
      case 'quantum':
        return <Globe className="h-8 w-8 text-quantum-gold" />;
      default:
        return <Sun className="h-8 w-8 text-quantum-gold" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 transition-all duration-500 hover:border-quantum-gold/60 flex flex-col justify-between overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_40px_rgba(208,173,115,0.15)] h-full"
    >
      {/* 3D Glassmorphic Glow and Color Backdrop */}
      <div 
        className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${pillar.icon3D} opacity-10 blur-2xl group-hover:opacity-20 transition-all duration-500 group-hover:scale-150`} 
      />

      {/* Isometric/3D look accent lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-quantum-gold/30 to-transparent" />
      <div className="absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-transparent via-quantum-gold/10 to-transparent" />

      <div>
        {/* Icon Row */}
        <div className="flex items-center justify-end mb-6">
          <div className="h-12 w-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center relative shadow-inner overflow-hidden group-hover:rotate-6 transition-all duration-500">
            <div className={`absolute inset-0 bg-gradient-to-tr ${pillar.icon3D} opacity-10`} />
            {getPillarIcon(pillar.id)}
          </div>
        </div>

        {/* Header */}
        <h3 className="font-display font-extrabold text-2xl text-white tracking-wide mb-1 group-hover:text-quantum-gold transition-colors duration-300">
          {pillar.title}
        </h3>
        <p className="font-sans font-medium text-[#d0ad73] text-sm mb-6 uppercase tracking-wider">
          {pillar.subtitle}
        </p>

        {/* Split Concepts */}
        <div className="space-y-5">
          {/* Concept 1 */}
          <div className="relative pl-4 border-l border-white/20 hover:border-quantum-gold transition-colors duration-300">
            <h4 className="font-display font-semibold text-white text-sm tracking-wide">
              {pillar.concept1}
            </h4>
            <p className="font-sans text-xs text-slate-300 mt-1 leading-relaxed">
              {pillar.concept1Desc}
            </p>
          </div>

          {/* Concept 2 */}
          <div className="relative pl-4 border-l border-white/20 hover:border-quantum-gold transition-colors duration-300">
            <h4 className="font-display font-semibold text-white text-sm tracking-wide">
              {pillar.concept2}
            </h4>
            <p className="font-sans text-xs text-slate-300 mt-1 leading-relaxed">
              {pillar.concept2Desc}
            </p>
          </div>
        </div>
      </div>

      {/* Decorative arrow/action link */}
      <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-quantum-gold/60 group-hover:text-quantum-gold transition-colors duration-300">
        <span>SABIDURÍA ACTIVA</span>
        <ArrowDownRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
      </div>
    </motion.div>
  );
}
