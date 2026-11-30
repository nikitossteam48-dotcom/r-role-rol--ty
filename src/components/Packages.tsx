import React from 'react';
import { PACKAGES, PackageOffer, CarClassId, CAR_CLASSES } from '../data/pricing';
import { Sparkles, Check, Clock, ArrowRight, ShieldCheck, Flame } from 'lucide-react';

interface PackagesProps {
  currentClass: CarClassId;
  onSelectPackage: (pkg: PackageOffer) => void;
}

export const Packages: React.FC<PackagesProps> = ({ currentClass, onSelectPackage }) => {
  const formatPrice = (num: number) => {
    return new Intl.NumberFormat('ru-RU').format(num) + ' ₽';
  };

  return (
    <section id="packages" className="relative py-24 sm:py-32 bg-[#090b10] border-t border-white/5 overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Комплексные программы ухода</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Пакетные решения <span className="text-gold-gradient">ZEUS</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Продуманные синергетические комплексы защиты и ухода. Выгоднее, чем заказ отдельных услуг, с максимальной гарантией сохранения первозданного вида.
          </p>

          <div className="mt-4 text-xs text-gold-300/90 font-medium">
            Цены пересчитаны для: <strong className="text-white">{CAR_CLASSES.find(c => c.id === currentClass)?.badge}</strong>
          </div>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => {
            const price = pkg.prices[currentClass];
            const isPopular = pkg.popular;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#141824] via-[#0d1017] to-[#0a0c10] border-2 border-gold-400 shadow-[0_0_40px_rgba(222,184,65,0.25)] lg:-translate-y-3'
                    : 'bg-[#0c1017] border border-white/10 hover:border-gold-400/40 shadow-xl'
                }`}
              >
                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-gold-500 to-amber-500 text-black text-[11px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 fill-black" />
                    <span>Флагманский выбор</span>
                  </div>
                )}

                <div>
                  {/* Top info */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-gold-400">
                      {pkg.tag}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-emerald-400 font-semibold">
                      {pkg.discountBadge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-black text-white leading-tight">
                    {pkg.name}
                  </h3>

                  <p className="mt-3 text-xs text-slate-300 leading-relaxed font-light">
                    {pkg.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                      Стоимость пакета под ключ:
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl sm:text-4xl font-black text-white">
                        {formatPrice(price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-gold-400" />
                      <span>Срок выполнения: {pkg.duration}</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="mt-6 space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 block mb-2">
                      Что входит в комплекс:
                    </span>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                      isPopular
                        ? 'bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black shadow-[0_0_25px_rgba(222,184,65,0.4)] hover:brightness-110'
                        : 'bg-white/10 hover:bg-gold-400 hover:text-black text-white border border-white/10 hover:border-gold-400'
                    }`}
                  >
                    <span>Выбрать {pkg.name.split(' ')[0]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
