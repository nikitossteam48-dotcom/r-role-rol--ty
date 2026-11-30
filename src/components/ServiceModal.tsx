import React from 'react';
import { X, Clock, CheckCircle2, Shield, Sparkles, ChevronRight } from 'lucide-react';
import { ServiceItem } from '../data/services';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (service: ServiceItem) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onBook }) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full rounded-2xl bg-[#0c1017] border border-white/20 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 border border-white/20 text-slate-300 hover:text-white transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Image */}
        <div className="relative aspect-[16/9] w-full bg-dark-950">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1017] via-transparent to-transparent opacity-90" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="px-2.5 py-1 rounded-md bg-gold-400/20 border border-gold-400/40 text-[10px] font-bold tracking-widest uppercase text-gold-400 inline-block mb-1">
              {service.subtitle}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white uppercase tracking-wide">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-2">
              Технологический регламент ZEUS
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Advantages */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">
              Что входит в процедуру:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metadata banner */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#141824] border border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-400 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Время выполнения</span>
                <span className="font-semibold text-white">{service.duration}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-gold-400 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase">Результат</span>
                <span className="font-semibold text-white">{service.result}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                onBook(service);
              }}
              className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(222,184,65,0.3)] hover:brightness-110 transition-all flex items-center justify-center gap-2"
            >
              <span>Записаться на эту услугу</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="py-3.5 px-6 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors text-center"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
