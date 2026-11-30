import React, { useState, useMemo } from 'react';
import { CAR_CLASSES, CarClassId, DETAILED_PRICING, ServicePrice } from '../data/pricing';
import { Calculator as CalcIcon, Check, Sparkles, Clock, ShieldCheck, ArrowRight, RefreshCcw } from 'lucide-react';

interface CalculatorProps {
  currentClass: CarClassId;
  onClassChange: (cls: CarClassId) => void;
  onBookCustomEstimate: (summary: {
    carClass: string;
    services: string[];
    totalPrice: number;
    estimatedDays: string;
  }) => void;
}

export const Calculator: React.FC<CalculatorProps> = ({
  currentClass,
  onClassChange,
  onBookCustomEstimate,
}) => {
  // Pre-select 2 popular items (e.g. Polishing + Ceramic)
  const [selectedIds, setSelectedIds] = useState<string[]>(["polishing", "ceramic"]);

  const toggleService = (id: string) => {
    // If selecting full ppf, deselect risk zones and vice versa
    if (id === "ppf-full") {
      setSelectedIds(prev => {
        const withoutRisk = prev.filter(item => item !== "ppf-front");
        return withoutRisk.includes("ppf-full")
          ? withoutRisk.filter(item => item !== "ppf-full")
          : [...withoutRisk, "ppf-full"];
      });
      return;
    }

    if (id === "ppf-front") {
      setSelectedIds(prev => {
        const withoutFull = prev.filter(item => item !== "ppf-full");
        return withoutFull.includes("ppf-front")
          ? withoutFull.filter(item => item !== "ppf-front")
          : [...withoutFull, "ppf-front"];
      });
      return;
    }

    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    let rawTotal = 0;
    const selectedServices: ServicePrice[] = [];

    selectedIds.forEach(id => {
      const s = DETAILED_PRICING.find(p => p.serviceId === id);
      if (s) {
        rawTotal += s.prices[currentClass];
        selectedServices.push(s);
      }
    });

    // Bundle bonus: 10% discount if 3 or more services selected
    const hasDiscount = selectedIds.length >= 3;
    const discountAmount = hasDiscount ? Math.round(rawTotal * 0.1) : 0;
    const finalTotal = rawTotal - discountAmount;

    // Estimate duration
    let estDays = "1–2 дня";
    if (selectedIds.includes("ppf-full")) {
      estDays = "4–5 дней";
    } else if (selectedIds.includes("ppf-front") || (selectedIds.includes("polishing") && selectedIds.includes("ceramic"))) {
      estDays = "2–3 дня";
    } else if (selectedIds.length === 1 && (selectedIds.includes("wash") || selectedIds.includes("leather") || selectedIds.includes("headlights"))) {
      estDays = "В день обращения (3–5 часов)";
    }

    return {
      rawTotal,
      hasDiscount,
      discountAmount,
      finalTotal,
      estDays,
      selectedServices
    };
  }, [selectedIds, currentClass]);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat('ru-RU').format(num) + ' ₽';
  };

  const handleBook = () => {
    const className = CAR_CLASSES.find(c => c.id === currentClass)?.badge || "Класс I";
    onBookCustomEstimate({
      carClass: className,
      services: calculation.selectedServices.map(s => s.title),
      totalPrice: calculation.finalTotal,
      estimatedDays: calculation.estDays,
    });
  };

  return (
    <section id="calculator" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <CalcIcon className="w-3.5 h-3.5" />
            <span>Интерактивный расчет стоимости</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Калькулятор <span className="text-gold-gradient">детейлинга</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Соберите индивидуальный комплекс услуг под ваши задачи. При выборе от 3 позиций применяется автоматическая студийная скидка 10%.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Service Checkboxes & Car Class Switcher */}
          <div className="lg:col-span-7 space-y-4">
            {/* Class switcher buttons */}
            <div className="p-4 rounded-2xl bg-[#0c1017] border border-white/10 mb-6">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                1. Выберите класс автомобиля:
              </span>
              <div className="grid grid-cols-3 gap-2">
                {CAR_CLASSES.map(cls => (
                  <button
                    key={cls.id}
                    onClick={() => onClassChange(cls.id)}
                    className={`p-2.5 rounded-xl text-center transition-all text-xs font-bold ${
                      currentClass === cls.id
                        ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black shadow-[0_0_15px_rgba(222,184,65,0.3)]'
                        : 'bg-[#141824] text-slate-300 hover:text-white border border-white/5'
                    }`}
                  >
                    {cls.name}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-2 text-center">
                {CAR_CLASSES.find(c => c.id === currentClass)?.badge}: {CAR_CLASSES.find(c => c.id === currentClass)?.examples}
              </p>
            </div>

            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block px-1">
              2. Отметьте необходимые позиции:
            </span>

            {/* Service Toggle List */}
            <div className="space-y-2.5">
              {DETAILED_PRICING.map(service => {
                const isChecked = selectedIds.includes(service.serviceId);
                const price = service.prices[currentClass];

                return (
                  <div
                    key={service.serviceId}
                    onClick={() => toggleService(service.serviceId)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between gap-4 ${
                      isChecked
                        ? 'bg-[#141926] border-gold-400/60 shadow-[0_0_20px_rgba(222,184,65,0.15)]'
                        : 'bg-[#0c1017] border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-gold-400 text-black'
                            : 'border border-white/20 bg-white/5'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                          {service.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Срок: {service.duration} • {service.warranty}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-display text-sm sm:text-base font-bold text-gold-300">
                        {formatPrice(price)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Summary & Instant Booking */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#121622] via-[#0c1017] to-[#080a10] border border-gold-400/30 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold tracking-widest uppercase text-gold-400">
                  Ваш расчет
                </span>
                <span className="text-xs text-slate-400">
                  Выбрано: <strong className="text-white">{selectedIds.length}</strong> поз.
                </span>
              </div>

              {/* Selected items pills */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {calculation.selectedServices.length === 0 ? (
                  <p className="text-xs text-slate-500 italic py-4 text-center">
                    Выберите хотя бы одну услугу в списке слева
                  </p>
                ) : (
                  calculation.selectedServices.map(s => (
                    <div key={s.serviceId} className="flex items-center justify-between text-xs text-slate-300 py-1 border-b border-white/5">
                      <span className="line-clamp-1">{s.title}</span>
                      <span className="font-medium text-white shrink-0 ml-2">
                        {formatPrice(s.prices[currentClass])}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Discounts & totals */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                {calculation.hasDiscount && (
                  <div className="flex items-center justify-between text-xs text-emerald-400 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                    <span>Скидка за комплекс (10%):</span>
                    <span className="font-bold">-{formatPrice(calculation.discountAmount)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    <span>Примерный срок:</span>
                  </div>
                  <span className="font-semibold text-white">{calculation.estDays}</span>
                </div>

                <div className="flex items-baseline justify-between pt-2">
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    Итого к оплате:
                  </span>
                  <div className="text-right">
                    <div className="font-display text-2xl sm:text-3xl font-black text-gold-gradient">
                      {formatPrice(calculation.finalTotal)}
                    </div>
                    {calculation.hasDiscount && (
                      <span className="text-[11px] text-slate-500 line-through">
                        {formatPrice(calculation.rawTotal)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={selectedIds.length === 0}
                onClick={handleBook}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(222,184,65,0.4)] hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <span>Записаться на рассчитанный комплекс</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>Фиксация стоимости и гарантия сохранения ЛКП</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
