import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, Sliders, CheckCircle2, AlertCircle, ArrowLeftRight } from 'lucide-react';

interface BeforeAfterProps {
  onOpenBooking: () => void;
}

interface CaseStudy {
  id: string;
  name: string;
  car: string;
  service: string;
  beforeImg: string;
  afterImg: string;
  beforeDesc: string;
  afterDesc: string;
  improvements: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "paint",
    name: "Восстановление ЛКП и Керамика",
    car: "Porsche 911 GT3 (Deep Black)",
    service: "Восстановительная полировка + 3 слоя керамики 9H",
    beforeImg: "./images/before-after-paint.jpg",
    afterImg: "./images/detailing-polishing.jpg",
    beforeDesc: "Множественная паутинка от щеточных моек, помутнение прозрачного слоя лака, голограммы на солнце, отсутствие гидрофоба.",
    afterDesc: "Абсолютная оптическая глубина чёрного цвета, 100% удаление голограмм, зеркальное отражение и мощный гидрофобный барьер.",
    improvements: ["Удалено до 95% царапин", "Глубокий зеркальный блеск", "Защита от реагентов и УФ"]
  },
  {
    id: "headlights",
    name: "Оптика: Шлифовка и Бронь PPF",
    car: "Mercedes-Benz S-Class",
    service: "Полировка оптики + оклейка полиуретаном TopCoat",
    beforeImg: "./images/macro-headlight.jpg",
    afterImg: "./images/macro-headlight.jpg",
    beforeDesc: "Помутневший поликарбонат, множественные сколы от трассового пескоструя, рассеивание пучка света.",
    afterDesc: "Кристально чистая прозрачность стеклянных линз, максимальная светоотдача фар и бронезащита от камней.",
    improvements: ["100% восстановление светосилы", "Защита от сколов и пескоструя", "Самозатягивание царапин"]
  },
  {
    id: "interior",
    name: "Химчистка и керамика кожи",
    car: "BMW M8 Competition",
    service: "Глубокая химчистка салона + керамика для кожи Nappa",
    beforeImg: "./images/interior-detailing.jpg",
    afterImg: "./images/interior-detailing.jpg",
    beforeDesc: "Засаленная лоснящаяся кожа, забитые пылью поры, следы от красителя джинсовой ткани.",
    afterDesc: "Естественный бархатистый матовый тон новой кожи, увлажненная структура и гидрофобный слой от красителей.",
    improvements: ["Оригинальная матовая текстура", "Защита от прокрашивания", "Гипоаллергенная стерильность"]
  }
];

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ onOpenBooking }) => {
  const [activeCase, setActiveCase] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0 to 100
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedX = Math.max(0, Math.min(x, rect.width));
    const percentage = (clampedX / rect.width) * 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging.current) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <section id="before-after" className="relative py-24 sm:py-32 bg-[#090b10] border-t border-white/5 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Трансформация автомобиля</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Результаты <span className="text-gold-gradient">До и После</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Потяните интерактивный разделитель, чтобы оценить разницу между состоянием автомобиля до визита в студию и после завершения детейлинг-протокола.
          </p>

          {/* Switcher buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                onClick={() => {
                  setActiveCase(study);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 ${
                  activeCase.id === study.id
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black shadow-[0_0_20px_rgba(222,184,65,0.3)]'
                    : 'bg-[#121620] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {study.name}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Stage */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => (isDragging.current = true)}
            onMouseUp={() => (isDragging.current = false)}
            onMouseLeave={() => (isDragging.current = false)}
            onMouseMove={handleMouseMove}
            onTouchStart={() => (isDragging.current = true)}
            onTouchEnd={() => (isDragging.current = false)}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[550px] rounded-2xl overflow-hidden border border-white/15 cursor-ew-resize shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
          >
            {/* AFTER Layer (Full Base Image) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={activeCase.afterImg}
                alt={`После: ${activeCase.name}`}
                className="w-full h-full object-cover object-center"
              />
              {/* Subtle ceramic shine highlight */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-400/5 to-transparent pointer-events-none" />

              {/* "ПОСЛЕ" Tag */}
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-gold-400/40 text-gold-400 text-xs font-bold uppercase tracking-widest shadow-lg">
                <Sparkles className="w-3.5 h-3.5" />
                <span>После детейлинга</span>
              </div>
            </div>

            {/* BEFORE Layer (Clipped to sliderPosition) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div
                className="absolute inset-0"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                  height: '100%',
                }}
              >
                {/* Before Image with authentic swirl haze filter or before image */}
                <img
                  src={activeCase.beforeImg}
                  alt={`До: ${activeCase.name}`}
                  className="w-full h-full object-cover object-center filter contrast-[0.9] brightness-[0.95]"
                />
                
                {/* Synthetic micro-marring swirl simulation overlay for the "Before" side if viewing paint */}
                {activeCase.id === "paint" && (
                  <div
                    className="absolute inset-0 opacity-40 pointer-events-none mix-blend-screen"
                    style={{
                      backgroundImage: `radial-gradient(circle at 40% 50%, rgba(255,255,255,0.7) 0%, transparent 60%), radial-gradient(circle at 60% 30%, rgba(255,255,255,0.5) 0%, transparent 50%)`,
                    }}
                  />
                )}

                {/* "ДО" Tag */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-slate-300 text-xs font-bold uppercase tracking-widest shadow-lg">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                  <span>До детейлинга</span>
                </div>
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-white via-gold-400 to-white shadow-[0_0_15px_rgba(222,184,65,0.8)] z-30"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Draggable Badge Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0a0d14] border-2 border-gold-400 flex items-center justify-center shadow-[0_0_20px_rgba(222,184,65,0.6)] cursor-ew-resize">
                <ArrowLeftRight className="w-4 h-4 text-gold-400 animate-pulse" />
              </div>
            </div>

            {/* Bottom prompt */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] text-slate-300 pointer-events-none z-20 flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-gold-400" />
              <span>Двигайте ползунок влево и вправо</span>
            </div>
          </div>

          {/* Description Card Below Comparison */}
          <div className="mt-8 p-6 rounded-2xl bg-[#0c1017] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                  {activeCase.car}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs text-slate-400">{activeCase.service}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5 text-xs">
                <div>
                  <span className="text-slate-400 block mb-1 font-semibold uppercase text-[10px] tracking-wider text-amber-400/90">
                    Состояние до:
                  </span>
                  <p className="text-slate-300">{activeCase.beforeDesc}</p>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 font-semibold uppercase text-[10px] tracking-wider text-emerald-400">
                    Результат после:
                  </span>
                  <p className="text-slate-300">{activeCase.afterDesc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-4">
                {activeCase.improvements.map((imp, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                    <span>{imp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 flex justify-end">
              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(222,184,65,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Записаться на преображение
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
