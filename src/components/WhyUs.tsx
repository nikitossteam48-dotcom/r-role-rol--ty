import React from 'react';
import { Eye, Shield, Award, Users, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const pillars = [
    {
      icon: Eye,
      title: "Внимание к каждой детали",
      description: "Мы замечаем и прорабатываем те нюансы, которые другие пропускают: стыки молдингов, рёбра жёсткости, подкапотные водостоки, труднодоступные решётки радиатора и фактуру кожаных швов."
    },
    {
      icon: Layers,
      title: "Профессиональный подход",
      description: "Строгое следование технологическим регламентам: контроль толщины ЛКП электронным микрометром перед полировкой, соблюдение температурного режима сушки и полимеризации керамики."
    },
    {
      icon: Sparkles,
      title: "Качественные материалы",
      description: "Работаем только с сертифицированными составами премиум-сегмента: кварцевая керамика повышенной твёрдости, бескислотная автохимия и оптический полиуретан ведущих мировых производителей."
    },
    {
      icon: Users,
      title: "Индивидуальная работа",
      description: "Каждый автомобиль уникален: состояние лака, тип кожи, условия эксплуатации. Мы не работаем по шаблонному конвейеру — для каждой машины составляется персональный план ухода."
    },
    {
      icon: Shield,
      title: "Комплексная защита",
      description: "Создаём синергию защитных барьеров: антигравийный полиуретан на зонах риска, гидрофобная керамика на кузове, антидождь на стёклах и консервация интерьера."
    }
  ];

  return (
    <section id="why-us" className="relative py-24 sm:py-32 bg-[#090b10] border-t border-white/5 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Стандарты студии</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Почему выбирают <span className="text-gold-gradient">ZEUS DETAILING</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Бескомпромиссные принципы нашей студии, гарантирующие сохранность, защиту и восхитительный вид вашего автомобиля.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className={`p-8 rounded-2xl bg-[#0c1017] border border-white/10 luxury-card-hover flex flex-col justify-between ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-6 shadow-[0_0_15px_rgba(222,184,65,0.15)]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-3 tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-gold-400/80 font-medium tracking-wider uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                  <span>Стандарт ZEUS</span>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Call to action banner */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-gold-500/15 via-[#0e121a] to-[#0a0c12] border border-gold-400/30 flex flex-col justify-between shadow-[0_0_30px_rgba(222,184,65,0.1)]">
            <div>
              <span className="text-xs font-bold tracking-super-wide text-gold-400 uppercase">
                Премиум-сервис
              </span>
              <h3 className="font-display text-xl font-bold text-white mt-2 leading-snug">
                Готовы доверить автомобиль профессионалам?
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Запишитесь на осмотр и консультацию. Мы проведем осмотр под специальным светом и подготовим индивидуальную программу детейлинга.
              </p>
            </div>

            <div className="mt-6">
              <a
                href="#contacts"
                className="inline-flex items-center justify-center w-full py-3 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-extrabold text-xs uppercase tracking-wider transition-colors shadow-[0_0_15px_rgba(222,184,65,0.3)]"
              >
                Посетить студию
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
