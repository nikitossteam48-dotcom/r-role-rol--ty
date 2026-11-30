import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

interface FinalCtaProps {
  onOpenBooking: () => void;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ onOpenBooking }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-[#07080a] border-t border-white/5 overflow-hidden select-none">
      {/* Background Hero Car Image */}
      <div className="absolute inset-0">
        <img
          src="./images/final-hero-car.jpg"
          alt="Твой автомобиль заслуживает большего — ZEUS DETAILING"
          className="w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.1] scale-105 transition-transform duration-1000"
          loading="lazy"
        />
        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/60 to-[#07080a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/90 via-transparent to-[#07080a]/90" />
      </div>

      {/* Atmospheric center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/40 bg-black/70 backdrop-blur-md text-gold-300 text-xs font-semibold uppercase tracking-super-wide mb-6 shadow-[0_0_20px_rgba(222,184,65,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>ZEUS DETAILING • {STUDIO_CONFIG.address.street}</span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-wider leading-tight drop-shadow-2xl">
          ТВОЙ АВТОМОБИЛЬ
          <span className="block text-gold-gradient mt-2">
            ЗАСЛУЖИВАЕТ БОЛЬШЕГО.
          </span>
        </h2>

        <p className="mt-6 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-2xl mx-auto tracking-wide">
          Доверьте уход профессионалам. Запишитесь на осмотр и защитите кузов на годы вперёд в закрытой студии на {STUDIO_CONFIG.address.street}.
        </p>

        {/* Big Action Button */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-10 py-5 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black font-black text-sm sm:text-base tracking-super-wide uppercase shadow-[0_0_35px_rgba(222,184,65,0.5)] hover:shadow-[0_0_55px_rgba(222,184,65,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <span>ЗАПИСАТЬСЯ НА ДЕТЕЙЛИНГ</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Privacy & Protocol Guarantee */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-gold-400" />
          <span>Конфиденциальность • Индивидуальный бокс • Гарантия на работы</span>
        </div>
      </div>
    </section>
  );
};
