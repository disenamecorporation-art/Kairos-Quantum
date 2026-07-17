import React, { useState, useEffect, useRef } from 'react';
import { BLOCKAGES_PRESETS } from '../data';
import { BlockageArea } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play, RotateCcw, ShieldAlert, CheckCircle2, ChevronRight, Activity, Eye, Zap } from 'lucide-react';

export default function QuantumAligner() {
  const [selectedId, setSelectedId] = useState(BLOCKAGES_PRESETS[0].id);
  const [status, setStatus] = useState<'idle' | 'scanning' | 'aligning' | 'completed'>('idle');
  const [coherence, setCoherence] = useState(BLOCKAGES_PRESETS[0].initialCoherence);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const [quantumLogs, setQuantumLogs] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const selectedPreset = BLOCKAGES_PRESETS.find(b => b.id === selectedId) || BLOCKAGES_PRESETS[0];

  // Reset when selected block changes
  useEffect(() => {
    setStatus('idle');
    setCoherence(selectedPreset.initialCoherence);
    setActiveStepIndex(-1);
    setQuantumLogs([]);
  }, [selectedId]);

  // Audio synthesis helper for sci-fi/quantum effects
  const playQuantumSound = (type: 'scan' | 'process' | 'complete') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      if (type === 'scan') {
        // Quick high-tech scanning sweep
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } else if (type === 'process') {
        // Repeated subtle quantum pulsing
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.setValueAtTime(330, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'complete') {
        // Radiant golden major chord gong
        const frequencies = [261.63, 329.63, 392.00, 523.25]; // C major chord
        frequencies.forEach(f => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
          osc.start();
          osc.stop(ctx.currentTime + 2.0);
        });
      }
    } catch (e) {
      // Audio context might be restricted by browser security policies
    }
  };

  // Scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [quantumLogs, activeStepIndex]);

  const handleStartScan = () => {
    setStatus('scanning');
    playQuantumSound('scan');
    setQuantumLogs(['[SISTEMA] Iniciando Escaneo de Campo Energético...', `[COHERENCIA] Leyendo vibración de la persona / estructura...`]);
    
    setTimeout(() => {
      setQuantumLogs(prev => [...prev, `[DIAGNÓSTICO] Debilidad encontrada: "${selectedPreset.weakness}"`, '[ESTADO] Listo para procedimiento de borrado y nivelación.']);
      setStatus('idle'); // scan done, now ready for alignment
    }, 1500);
  };

  const handleStartAlignment = () => {
    if (status === 'aligning' || status === 'completed') return;
    setStatus('aligning');
    setQuantumLogs(prev => [...prev, '[SISTEMA] Iniciando Alineación de Tres Pilares...']);
    
    let step = 0;
    setActiveStepIndex(0);

    const runNextStep = () => {
      if (step < selectedPreset.steps.length) {
        const log = selectedPreset.steps[step];
        setQuantumLogs(prev => [...prev, `[PILAR-VIBRACIONAL] ${log}`]);
        setActiveStepIndex(step);
        playQuantumSound('process');

        // Increase coherence partially
        const stepIncrease = Math.floor((100 - selectedPreset.initialCoherence) / selectedPreset.steps.length);
        setCoherence(prev => Math.min(prev + stepIncrease, 100));

        step++;
        setTimeout(runNextStep, 1300);
      } else {
        // Complete state
        setStatus('completed');
        setCoherence(100);
        setQuantumLogs(prev => [
          ...prev, 
          '[ALINEACIÓN] ¡Proceso Completado exitosamente!',
          '[YUEN] Debilidades borradas a 0 - (menos) infinito al 100% del tiempo con potencial infinito.',
          '[KABBALAH] Vasija restaurada y alineada con el flujo divino de abundancia (Tikún Activo).',
          '[COHERENCIA TOTAL] 100% de coherencia electromagnética estabilizada.'
        ]);
        playQuantumSound('complete');
      }
    };

    setTimeout(runNextStep, 800);
  };

  const handleReset = () => {
    setStatus('idle');
    setCoherence(selectedPreset.initialCoherence);
    setActiveStepIndex(-1);
    setQuantumLogs([]);
  };

  return (
    <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
      {/* Decorative Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      {/* Floating Golden Orbs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-quantum-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Title */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
            <Sparkles className="h-6 w-6 text-quantum-gold" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-white tracking-wide uppercase">
              Alineador Cuántico en Vivo
            </h3>
            <p className="font-sans text-xs text-quantum-gold">
              Borrado inmediato de debilidades y ampliación de vasija en tiempo real
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Preset Selector & Status */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <label className="block font-mono text-[10px] text-quantum-gold tracking-widest uppercase mb-2">
                Seleccione el Área de Bloqueo:
              </label>
              <div className="relative">
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  disabled={status === 'aligning'}
                  className="w-full bg-white/[0.04] backdrop-blur-md border border-white/15 rounded-xl px-4 py-3 text-sm text-white font-display focus:outline-none focus:border-quantum-gold focus:ring-1 focus:ring-quantum-gold/50 cursor-pointer disabled:opacity-50 transition-all"
                >
                  {BLOCKAGES_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id} className="bg-quantum-obsidian text-white">
                      {preset.category === 'business' ? '🏢 ' : '👤 '} {preset.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Diagnostics Panel */}
            <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px] text-quantum-gold tracking-widest uppercase">
                    Diagnóstico Inicial
                  </span>
                  <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono ${
                    selectedPreset.category === 'business' 
                      ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' 
                      : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  }`}>
                    {selectedPreset.category === 'business' ? 'Corporativo B2B' : 'Personal B2C'}
                  </span>
                </div>
                
                <h4 className="font-display font-semibold text-white text-base mb-2">
                  {selectedPreset.name}
                </h4>
                
                <p className="font-sans text-sm text-slate-300 italic mb-4 leading-relaxed">
                  "{selectedPreset.weakness}"
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 mt-3">
                <div className="flex items-center space-x-2 text-xs text-quantum-gold/80 font-mono">
                  <Zap className="h-3.5 w-3.5 text-quantum-gold animate-pulse" />
                  <span>Método de acción recomendado:</span>
                </div>
                <p className="font-sans text-xs text-white mt-1 font-medium">
                  {selectedPreset.alignmentMethod}
                </p>
              </div>
            </div>

            {/* Interactive Control CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              {quantumLogs.length === 0 && (
                <button
                  onClick={handleStartScan}
                  disabled={status === 'scanning'}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-display text-xs font-semibold tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>{status === 'scanning' ? 'ESCANEANDO...' : 'RECONOCER CAMPO'}</span>
                </button>
              )}

              {quantumLogs.length > 0 && (
                <button
                  onClick={handleReset}
                  disabled={status === 'aligning'}
                  className="py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white rounded-xl transition-all flex items-center justify-center cursor-pointer disabled:opacity-50"
                  title="Reiniciar Portal"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}

              <button
                onClick={handleStartAlignment}
                disabled={status === 'aligning' || status === 'scanning' || status === 'completed'}
                className="flex-2 py-3 bg-quantum-gold text-quantum-deep font-display text-xs font-bold tracking-widest rounded-xl hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-400 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-quantum-gold/10 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>
                  {status === 'aligning' 
                    ? 'ALINEANDO...' 
                    : status === 'completed' 
                    ? 'ALINEADO AL 100%' 
                    : 'ALINEACIÓN INSTANTÁNEA'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Visualization & Console Logs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Holographic / Coherence Display */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-white/[0.02] border border-white/10 rounded-xl p-5 relative overflow-hidden">
              
              {/* Coherence Ring SVG */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center relative">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  
                  {/* Outer spinning ring */}
                  <div className={`absolute inset-0 rounded-full border border-dashed border-quantum-gold/40 animate-[spin_20s_linear_infinite] ${
                    status === 'aligning' ? 'border-amber-400 opacity-100 scale-105' : ''
                  }`} />
                  
                  {/* Radiant aura gradient */}
                  <div className={`absolute w-24 h-24 rounded-full bg-gradient-to-tr from-quantum-gold/10 to-transparent blur-xl transition-all duration-1000 ${
                    status === 'completed' ? 'scale-150 from-quantum-gold/30 bg-amber-400/20' : ''
                  }`} />

                  {/* SVG circular progress */}
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="50"
                      className="stroke-white/5"
                      strokeWidth="6"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="50"
                      className="stroke-quantum-gold"
                      strokeWidth="6"
                      fill="transparent"
                      strokeDasharray={314}
                      initial={{ strokeDashoffset: 314 }}
                      animate={{ strokeDashoffset: 314 - (314 * coherence) / 100 }}
                      transition={{ duration: status === 'aligning' ? 0.8 : 1.2, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Coherence text inside the ring */}
                  <div className="absolute flex flex-col items-center">
                    <span className="font-mono text-[9px] tracking-widest text-quantum-gold/80 uppercase">
                      COHERENCIA
                    </span>
                    <span className="font-display font-extrabold text-3xl text-white mt-1">
                      {coherence}%
                    </span>
                    <span className="font-mono text-[8px] text-quantum-gold/60 mt-0.5">
                      {status === 'completed' ? 'POTENCIAL ∞' : 'ESTADO ESTABLE'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status information */}
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-center space-x-2">
                  <Activity className={`h-4 w-4 ${status === 'aligning' ? 'text-amber-400 animate-pulse' : 'text-quantum-gold'}`} />
                  <span className="font-mono text-xs text-white font-semibold">
                    ESTADO DEL CAMPO
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-slate-400">Neutralidad Yuen:</span>
                    <span className={status === 'completed' ? 'text-quantum-gold font-bold' : 'text-slate-300'}>
                      {status === 'completed' ? '100% Vacío Activo' : 'Cargando...'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-slate-400">Vasija Receptora:</span>
                    <span className={status === 'completed' ? 'text-quantum-gold font-bold' : 'text-slate-300'}>
                      {status === 'completed' ? 'Sin Bloqueos' : 'Bloqueos Activos'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-slate-400">Frecuencia Vibracional:</span>
                    <span className={status === 'completed' ? 'text-quantum-gold font-bold' : 'text-slate-300'}>
                      {status === 'completed' ? 'Máxima Armonía' : 'Entrópica'}
                    </span>
                  </div>
                </div>

                {status === 'completed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 border border-white/15 rounded-lg p-2.5 flex items-center space-x-2 mt-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-quantum-gold flex-shrink-0" />
                    <span className="text-[10px] font-sans text-amber-100 font-medium leading-tight">
                      Salto cuántico completado. El orden divino ha sido restaurado en tu vida.
                    </span>
                  </motion.div>
                )}
              </div>

            </div>

            {/* Console Logger */}
            <div className="flex-grow flex flex-col justify-between bg-white/[0.01] border border-white/10 rounded-xl overflow-hidden min-h-[180px] max-h-[240px]">
              <div className="bg-white/[0.03] px-4 py-2 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="relative flex h-2 w-2">
                    <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      status === 'aligning' ? 'animate-ping bg-amber-400' : 'bg-emerald-400'
                    }`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${
                      status === 'aligning' ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}></span>
                  </span>
                  <span className="font-mono text-[10px] text-quantum-gold tracking-widest uppercase font-semibold">
                    Consola Cuántica de Alineación
                  </span>
                </div>
                <span className="font-mono text-[9px] text-slate-500">
                  KAIROS_OS_V2.0
                </span>
              </div>

              {/* Logs Stream */}
              <div 
                ref={logContainerRef}
                className="p-4 overflow-y-auto flex-grow font-mono text-[11px] space-y-2.5 scrollbar-thin scrollbar-thumb-quantum-gold/20"
              >
                {quantumLogs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 italic text-center space-y-1">
                    <p className="text-xs">Consola en espera de escaneo...</p>
                    <p className="text-[9px] text-slate-600">Presiona "RECONOCER CAMPO" para comenzar la evaluación vibracional.</p>
                  </div>
                ) : (
                  quantumLogs.map((log, idx) => {
                    let color = 'text-slate-300';
                    if (log.startsWith('[SISTEMA]')) color = 'text-sky-300 font-semibold';
                    if (log.startsWith('[COHERENCIA]')) color = 'text-emerald-300';
                    if (log.startsWith('[DIAGNÓSTICO]')) color = 'text-red-300 font-semibold';
                    if (log.startsWith('[PILAR-VIBRACIONAL]')) color = 'text-quantum-gold font-medium';
                    if (log.startsWith('[ALINEACIÓN]')) color = 'text-emerald-400 font-bold';
                    if (log.startsWith('[YUEN]') || log.startsWith('[KABBALAH]')) color = 'text-amber-100';

                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-start space-x-1.5 ${color}`}
                      >
                        <ChevronRight className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 opacity-60" />
                        <span>{log}</span>
                      </motion.div>
                    );
                  })
                )}
                {status === 'aligning' && (
                  <div className="flex items-center space-x-1 text-quantum-gold animate-pulse pl-5">
                    <span className="h-1.5 w-1.5 bg-quantum-gold rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="h-1.5 w-1.5 bg-quantum-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="h-1.5 w-1.5 bg-quantum-gold rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    <span className="text-[10px] italic ml-1">Efectuando borrado cuántico instantáneo...</span>
                  </div>
                )}
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
