import React from 'react';
import { Eye, Shield, Cpu, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Философия совершенства</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide leading-tight">
            О студии <span className="text-gold-gradient">ZEUS DETAILING</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Мы не просто моем или полируем автомобили. Мы создаём безупречную эстетику, в которой каждая грань кузова, каждый стежок кожи и каждый элемент оптики доведены до состояния абсолютной гармонии.
          </p>
        </div>

        {/* 2-Column Content: Left Studio Presentation, Right Studio Image & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Principles & Methodology */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0c0f15]/80 border border-white/10 luxury-card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold-400/10 border border-gold-400/30 text-gold-400 shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    Хирургическая инспекция ЛКП
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Каждая деталь автомобиля исследуется под многоспектральным освещением с разной цветовой температурой (от тёплого 3000K до холодного 6500K) и цифровым толщиномером. Мы точно знаем толщину лака до единого микрона перед началом работ.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0c0f15]/80 border border-white/10 luxury-card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold-400/10 border border-gold-400/30 text-gold-400 shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    Микроклимат и стерильность бокса
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Нанесение керамических составов и защитных полиуретановых плёнок требует строгой изоляции от уличной пыли, поддержания стабильной температуры (+21°C) и влажности воздуха для правильной полимеризации кристаллических связей.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0c0f15]/80 border border-white/10 luxury-card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gold-400/10 border border-gold-400/30 text-gold-400 shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-wide">
                    Бережное отношение к каждому автомобилю
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Никаких агрессивных щелочных составов и грубого механического воздействия. Мы работаем исключительно по индивидуальному технологическому регламенту, ориентируясь на премиальные марки автомобилей.
                  </p>
                </div>
              </div>
            </div>

            {/* Studio location prompt */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-gold-400/5 border border-gold-400/20 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
              <span>
                Студия расположена по адресу: <strong className="text-white font-semibold">{STUDIO_CONFIG.address.street}</strong>. Закрытый охраняемый бокс с видеонаблюдением 24/7.
              </span>
            </div>
          </div>

          {/* Right Column: Visual of the ZEUS studio interior with real AI photography */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
              <img
                src="./images/studio-interior.jpg"
                alt="Интерьер детейлинг-студии ZEUS DETAILING"
                className="w-full h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-transparent opacity-80" />
              
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-[#07080a]/85 backdrop-blur-md border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold tracking-widest text-gold-400 uppercase">
                    ZEUS DETAILING BAY
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {STUDIO_CONFIG.address.street}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs text-slate-300 pt-2 border-t border-white/10">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                    <span>Световой тоннель 360°</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                    <span>Фильтрация воздуха</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                    <span>Охраняемая зона</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                    <span>Индивидуальный бокс</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
