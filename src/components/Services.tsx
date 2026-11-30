import React, { useState } from 'react';
import { SERVICES, ServiceItem } from '../data/services';
import { ArrowUpRight, Clock, CheckCircle, Info, Sparkles, HelpCircle } from 'lucide-react';

interface ServicesProps {
  onSelectService: (service: ServiceItem, mode: 'book' | 'inquiry') => void;
  onOpenDetails: (service: ServiceItem) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService, onOpenDetails }) => {
  const [filter, setFilter] = useState<'all' | 'exterior' | 'protection' | 'interior'>('all');

  const filteredServices = SERVICES.filter(service => {
    if (filter === 'all') return true;
    return service.category === filter;
  });

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Профессиональные услуги</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
              Услуги студии <span className="text-gold-gradient">ZEUS</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-light">
              Полный спектр премиального ухода и защиты экстерьера и интерьера. Стоимость рассчитывается индивидуально в зависимости от класса автомобиля, текущего состояния и выбранных материалов.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Все услуги' },
              { id: 'exterior', label: 'Кузов и оптика' },
              { id: 'protection', label: 'Защита и плёнка' },
              { id: 'interior', label: 'Интерьер' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black shadow-[0_0_20px_rgba(222,184,65,0.3)]'
                    : 'bg-[#10141d] text-slate-300 hover:text-white border border-white/10 hover:border-gold-400/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid (8 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between rounded-2xl bg-[#0c0f16] border border-white/10 overflow-hidden luxury-card-hover"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-900">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f16] via-transparent to-transparent opacity-90" />
                  
                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-medium text-slate-300">
                    <Clock className="w-3 h-3 text-gold-400" />
                    <span>{service.duration}</span>
                  </div>

                  {/* Subtitle tag */}
                  <div className="absolute bottom-3 left-4 text-[11px] font-semibold tracking-wider uppercase text-gold-400">
                    {service.subtitle}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-gold-300 transition-colors tracking-wide">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Key points */}
                  <ul className="mt-4 space-y-1.5 border-t border-white/5 pt-3">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[11px] text-slate-400">
                        <CheckCircle className="w-3.5 h-3.5 text-gold-400/80 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer: Buttons */}
              <div className="p-5 pt-0 mt-2 space-y-2">
                <div className="flex items-center gap-2">
                  {/* Primary CTA: Записаться */}
                  <button
                    onClick={() => onSelectService(service, 'book')}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all text-center"
                  >
                    Записаться
                  </button>

                  {/* Secondary: Уточнить стоимость */}
                  <button
                    onClick={() => onSelectService(service, 'inquiry')}
                    className="py-2.5 px-3 rounded-xl border border-white/15 hover:border-gold-400/40 bg-white/[0.03] text-slate-200 hover:text-white text-xs font-semibold tracking-wider transition-all"
                    title="Уточнить стоимость услуги"
                  >
                    Уточнить
                  </button>
                </div>

                {/* Details modal link */}
                <button
                  onClick={() => onOpenDetails(service)}
                  className="w-full text-center py-1 text-[11px] text-slate-400 hover:text-gold-300 transition-colors flex items-center justify-center gap-1"
                >
                  <Info className="w-3 h-3 text-gold-400" />
                  <span>Подробнее о технологии</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
