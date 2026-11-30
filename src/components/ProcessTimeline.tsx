import React from 'react';
import { Sparkles, Scan, Search, Award, ShieldCheck, Microscope, CheckCircle2 } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Глубокая деконтаминация ЛКП",
      subtitle: "Химическая и механическая очистка",
      desc: "Удаление въевшихся тормозных металлических вкраплений, дорожного битума, древесной смолы и статичной грязи составами с нейтральным pH и синтетической глиной.",
      time: "2–3 часа"
    },
    {
      num: "02",
      title: "Микрометрическая диагностика",
      subtitle: "Замер толщины заводского лака",
      desc: "Инспекция каждого элемента кузова цифровым толщиномером с шагом в 1 микрон. Анализ рисок под контрольным светом (3000K, 4500K, 6500K) для безопасной полировки.",
      time: "1–2 часа"
    },
    {
      num: "03",
      title: "Прецизионная восстановительная полировка",
      subtitle: "Удаление до 95% микрорисок и паутины",
      desc: "Пошаговая коррекция лака эксцентриковыми и роторными машинками Rupes с подбором связок кругов и паст без перегрева и истончения заводского лака.",
      time: "1–2 дня"
    },
    {
      num: "04",
      title: "Нанесение защитных барьеров (PPF / 9H)",
      subtitle: "Кварцевая керамика или полиуретан",
      desc: "Оклейка полиуретаном с подворотом кромок или послойная укладка керамики 9H в условиях стабильной температуры +21°C и влажности для правильной кристаллизации.",
      time: "1–3 дня"
    },
    {
      num: "05",
      title: "Финишная инспекция в световом тоннеле",
      subtitle: "Приёмка старшим мастером студии",
      desc: "Контроль под светом светового тоннеля 360°. Никаких голограмм, следов пасты или непроклеенных стыков. Выдача автомобиля владельцу в состоянии совершенства.",
      time: "2 часа"
    }
  ];

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-[#090b10] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Microscope className="w-3.5 h-3.5" />
            <span>Хирургическая точность</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            5 этапов регламента <span className="text-gold-gradient">ZEUS</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Как мы доводим каждый автомобиль до выставочного музейного идеала. Никакой спешки — только строгая технологическая дисциплина.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0c1017] border border-white/10 luxury-card-hover flex flex-col justify-between relative group"
            >
              {/* Step Number with Gold Accent */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-3xl font-black text-gold-400/80 group-hover:text-gold-300 transition-colors">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400 px-2 py-0.5 rounded bg-white/5">
                    {step.time}
                  </span>
                </div>

                <h3 className="font-display text-sm font-bold text-white mb-1.5 group-hover:text-gold-300 transition-colors leading-snug">
                  {step.title}
                </h3>

                <h4 className="text-[11px] font-semibold text-gold-400/90 mb-3">
                  {step.subtitle}
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-slate-400">
                <CheckCircle2 className="w-3 h-3 text-gold-400" />
                <span>Контрольный чек-лист</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
