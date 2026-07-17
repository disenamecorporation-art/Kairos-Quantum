import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldAlert, Sparkles, Trash2 } from 'lucide-react';
import { CONTACT_INFO } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    consultationType: 'personal',
    specificService: 'yuen_personal',
    blockageDescription: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [submissions, setSubmissions] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('kairos_quantum_requests');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setStatus('submitting');

    // Simulate quantum connection and network request
    setTimeout(() => {
      const newSubmission = {
        ...formData,
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toLocaleString(),
        status: 'Alineado y Recibido'
      };

      const updatedSubmissions = [newSubmission, ...submissions];
      setSubmissions(updatedSubmissions);
      try {
        localStorage.setItem('kairos_quantum_requests', JSON.stringify(updatedSubmissions));
      } catch (e) {}

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        consultationType: 'personal',
        specificService: 'yuen_personal',
        blockageDescription: '',
      });
    }, 2000);
  };

  const handleDeleteSubmission = (id: string) => {
    const updated = submissions.filter(sub => sub.id !== id);
    setSubmissions(updated);
    try {
      localStorage.setItem('kairos_quantum_requests', JSON.stringify(updated));
    } catch (e) {}
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Contact Information & Coordinates */}
      <div className="lg:col-span-5 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-quantum-gold/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-6">
          <div>
            <h3 className="font-display font-extrabold text-2xl text-white tracking-wide mt-3 mb-2">
              Inicia tu Salto Cuántico Hoy
            </h3>
            <p className="font-sans text-sm text-slate-300 leading-relaxed">
              Ponte en contacto para agendar tu diagnóstico personalizado o programar un retainer energético para tu empresa.
            </p>
          </div>

          <div className="space-y-4">
            {/* Email Link */}
            <a 
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-start space-x-3.5 p-3.5 bg-white/[0.02] border border-white/10 rounded-xl hover:border-quantum-gold/40 hover:bg-white/[0.05] transition-all group cursor-pointer"
            >
              <div className="p-2.5 bg-quantum-gold/15 rounded-lg border border-quantum-gold/30 group-hover:bg-quantum-gold group-hover:text-quantum-deep transition-all duration-300 text-quantum-gold">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-wider text-quantum-gold/80 uppercase">
                  Correo Electrónico
                </p>
                <p className="font-sans font-medium text-white text-sm group-hover:text-quantum-gold transition-colors break-all">
                  {CONTACT_INFO.email}
                </p>
              </div>
            </a>

            {/* Phone numbers */}
            <div className="p-3.5 bg-white/[0.02] border border-white/10 rounded-xl space-y-3.5">
              <div className="flex items-center space-x-2 text-quantum-gold font-sans text-[9px] tracking-widest uppercase">
                <Phone className="h-4 w-4" />
                <span>Líneas Telefónicas</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONTACT_INFO.phones.map((p, i) => (
                  <a
                    key={i}
                    href={`https://wa.me/${p.number.replace(/\s+/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-white/[0.02] border border-white/10 rounded-lg text-center hover:border-quantum-gold/50 hover:bg-white/[0.05] transition-all cursor-pointer block"
                  >
                    <p className="font-sans text-[10px] text-slate-400 mb-0.5">{p.label}</p>
                    <p className="font-sans text-xs text-white font-bold tracking-wider hover:text-quantum-gold transition-colors">{p.number}</p>
                  </a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start space-x-3.5 p-3.5 bg-white/[0.02] border border-white/10 rounded-xl">
              <div className="p-2.5 bg-quantum-gold/15 rounded-lg border border-quantum-gold/30 text-quantum-gold">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[9px] tracking-wider text-quantum-gold/80 uppercase">
                  Sede y Ubicación
                </p>
                <p className="font-sans font-medium text-white text-sm">
                  {CONTACT_INFO.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative quote */}
        <div className="border-t border-white/10 pt-6 mt-6">
          <p className="font-sans text-xs text-quantum-gold/90 italic leading-relaxed">
            "No tienes que esperar una vida entera para ver resultados. Tu momento es ahora."
          </p>
          <p className="font-sans text-[8px] text-slate-500 tracking-wider mt-1 uppercase">
            — El Nacimiento de Kairos Quantum
          </p>
        </div>
      </div>

      {/* Booking Form Card */}
      <div className="lg:col-span-7 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 relative shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-5"
          >
            <div className="h-16 w-16 bg-quantum-gold/10 border border-quantum-gold rounded-full flex items-center justify-center text-quantum-gold animate-bounce">
              <Sparkles className="h-8 w-8" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-2xl text-white tracking-wide">
                Sintonía Cuántica Establecida
              </h4>
              <p className="font-sans text-sm text-slate-300 max-w-md mx-auto mt-2 leading-relaxed">
                Hemos registrado tu solicitud de alineación energética. Se ha creado una frecuencia de enlace sagrado. Nos comunicaremos contigo a la velocidad de la neutralidad.
              </p>
            </div>
            <button
              onClick={() => setStatus('idle')}
              className="px-6 py-2 bg-quantum-gold text-quantum-deep font-display text-xs font-bold tracking-widest rounded-xl hover:bg-amber-400 transition-colors cursor-pointer"
            >
              ENVIAR OTRA SOLICITUD
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-quantum-gold transition-colors placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Ej. carlos@empresa.com"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-quantum-gold transition-colors placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                  Teléfono (WhatsApp)
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Ej. +58 412 1234567"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-quantum-gold transition-colors placeholder:text-slate-500"
                />
              </div>
              <div>
                <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                  Tipo de Enfoque
                </label>
                <div className="flex bg-white/[0.02] rounded-xl p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, consultationType: 'personal', specificService: 'yuen_personal' })}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      formData.consultationType === 'personal'
                        ? 'bg-white text-quantum-deep'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Personal (B2C)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, consultationType: 'business', specificService: 'yuen_business' })}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      formData.consultationType === 'business'
                        ? 'bg-white text-quantum-deep'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Empresarial (B2B)
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                Servicio de Interés Especial
              </label>
              <select
                value={formData.specificService}
                onChange={(e) => setFormData({ ...formData, specificService: e.target.value })}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-display focus:outline-none focus:border-quantum-gold cursor-pointer"
              >
                {formData.consultationType === 'personal' ? (
                  <>
                    <option value="yuen_personal" className="bg-quantum-obsidian text-white">Método Yuen: Borrado de traumas y dolores</option>
                    <option value="relations" className="bg-quantum-obsidian text-white">Alineación Cuántica de Relaciones / Familia</option>
                    <option value="tree_of_life" className="bg-quantum-obsidian text-white">Cábala: Mapa del Árbol de la Vida y Tikún</option>
                    <option value="abundance_clearing" className="bg-quantum-obsidian text-white">Remoción de Bloqueos de Abundancia</option>
                    <option value="kabbalah_coaching" className="bg-quantum-obsidian text-white">Coaching Espiritual & Meditaciones</option>
                    <option value="vip_mentor" className="bg-quantum-obsidian text-white">Mentoría VIP "Propósito Cósmico"</option>
                  </>
                ) : (
                  <>
                    <option value="yuen_business" className="bg-quantum-obsidian text-white">Diagnóstico Estructural y Energético de Empresa</option>
                    <option value="spaces_clearing" className="bg-quantum-obsidian text-white">Limpieza Cuántica de Espacios Físicos</option>
                    <option value="quantum_recruiting" className="bg-quantum-obsidian text-white">Selección Cuántica de Personal</option>
                    <option value="sales_boost" className="bg-quantum-obsidian text-white">Fortalecimiento de Flujo Financiero y Ventas</option>
                    <option value="partners_harmony" className="bg-quantum-obsidian text-white">Geometría del Negocio (Conflictos de Socios)</option>
                    <option value="retainer" className="bg-quantum-obsidian text-white">Retainer Energético Mensual Corporativo</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block font-sans text-[9px] text-quantum-gold tracking-widest uppercase mb-1.5 font-semibold">
                Describe brevemente el bloqueo que deseas resolver
              </label>
              <textarea
                rows={3}
                required
                value={formData.blockageDescription}
                onChange={(e) => setFormData({ ...formData, blockageDescription: e.target.value })}
                placeholder="Ej. Siento una barrera invisible que sabotea las ventas de mi oficina..."
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white font-sans focus:outline-none focus:border-quantum-gold transition-colors placeholder:text-slate-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3.5 bg-gradient-to-r from-quantum-gold via-amber-400 to-quantum-gold text-quantum-deep font-display text-xs font-bold tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(208,173,115,0.3)] transition-all flex items-center justify-center space-x-2 cursor-pointer uppercase disabled:opacity-50"
            >
              {status === 'submitting' ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-quantum-deep border-t-transparent" />
                  <span>Estableciendo sintonía cuántica...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Agendar Alineación y Contactar</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Local Storage Submissions History Viewer */}
        {submissions.length > 0 && (
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex items-center justify-between mb-3">
              <h5 className="font-display font-semibold text-white text-xs tracking-wider uppercase">
                Historial de Solicitudes Locales ({submissions.length})
              </h5>
              <span className="font-sans text-[8px] text-slate-400">PERSISTENCIA LOCAL ACTIVA</span>
            </div>
            <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1">
              {submissions.map((sub) => (
                <div key={sub.id} className="bg-white/[0.02] border border-white/10 rounded-lg p-3 flex justify-between items-center text-xs">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-sans font-semibold text-white">{sub.name}</span>
                      <span className="text-[10px] font-sans px-1.5 py-0.2 bg-quantum-gold/10 text-quantum-gold border border-quantum-gold/20 rounded">
                        {sub.specificService.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <p className="font-sans text-[9px] text-slate-400 mt-1">Sintonizado: {sub.timestamp}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-sans text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {sub.status}
                    </span>
                    <button
                      onClick={() => handleDeleteSubmission(sub.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
