import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, Sliders, CheckCircle2, AlertCircle, ArrowLeftRight } from 'lucide-react';

interface BeforeAfterProps {
  onOpenBooking: () => void;
}

interface CaseStudy {
  id: 'paint' | 'headlights' | 'interior';
  name: string;
  car: string;
  service: string;
  image: string;
  beforeDesc: string;
  afterDesc: string;
  improvements: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "paint",
    name: "Восстановление ЛКП и Керамика",
    car: "Глубокий чёрный металлик",
    service: "Восстановительная полировка + 3 слоя керамики 9H",
    image: "./images/before-after-paint.jpg",
    beforeDesc: "Множественная паутинка от моек, помутнение прозрачного слоя лака, голограммы под светом, отсутствие гидрофоба.",
    afterDesc: "Абсолютная оптическая глубина чёрного цвета, удаление голограмм, зеркальное отражение и мощный гидрофобный барьер.",
    improvements: ["Удалено до 95% царапин", "Глубокий зеркальный блеск", "Защита от реагентов и УФ"]
  },
  {
    id: "headlights",
    name: "Оптика: Шлифовка и Бронь PPF",
    car: "Матричная LED-оптика",
    service: "Полировка оптики + оклейка полиуретаном TopCoat",
    image: "./images/macro-headlight.jpg",
    beforeDesc: "Помутневший пожелтевший поликарбонат, множественные сколы от трассового пескоструя, рассеивание пучка света.",
    afterDesc: "Кристальная прозрачность оптики, максимальная светоотдача фар и антигравийная защита полиуретаном от камней.",
    improvements: ["Восстановление светосилы", "Защита от сколов и пескоструя", "Самозатягивание царапин"]
  },
  {
    id: "interior",
    name: "Химчистка и керамика кожи",
    car: "Салон из перфорированной кожи Nappa",
    service: "Глубокая химчистка салона + керамика для кожи",
    image: "./images/interior-detailing.jpg",
    beforeDesc: "Засаленная лоснящаяся кожа, забитые пылью поры, потемневшие швы и следы красителя от одежды.",
    afterDesc: "Естественный бархатистый матовый тон новой кожи, увлажнённая структура и защитный барьер от окрашивания.",
    improvements: ["Оригинальная матовая текстура", "Защита от прокрашивания", "Гипоаллергенная стерильность"]
  }
];

export const BeforeAfter: React.FC<BeforeAfterProps> = ({ onOpenBooking }) => {
  const [activeCase, setActiveCase] = useState<CaseStudy>(CASE_STUDIES[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedX = Math.max(2, Math.min(x, rect.width - 2));
    setSliderPosition((clampedX / rect.width) * 100);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    handleMove(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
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
            Потяните интерактивный разделитель, чтобы сравнить состояние автомобиля до визита в студию и после завершения детейлинг-протокола.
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
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[550px] rounded-2xl overflow-hidden border border-white/15 cursor-ew-resize touch-none shadow-[0_20px_60px_rgba(0,0,0,0.85)] bg-black"
          >
            {/* AFTER Layer (Full Base) */}
            <div className="absolute inset-0 w-full h-full">
              {activeCase.id === 'paint' ? (
                /* Symmetric mirror of the polished right half of before-after-paint.jpg for a seamless full-hood mirror gloss */
                <div className="w-full h-full grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={activeCase.image}
                      alt="После полировки (левая сторона)"
                      draggable={false}
                      className="w-[200%] max-w-none h-full object-cover object-right -translate-x-1/2 -scale-x-100"
                    />
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={activeCase.image}
                      alt="После полировки (правая сторона)"
                      draggable={false}
                      className="w-[200%] max-w-none h-full object-cover object-right -translate-x-1/2"
                    />
                  </div>
                </div>
              ) : (
                <img
                  src={activeCase.image}
                  alt={`После: ${activeCase.name}`}
                  draggable={false}
                  className="w-full h-full object-cover object-center contrast-[1.08] saturate-[1.1]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-400/5 to-transparent pointer-events-none" />

              {/* "ПОСЛЕ" Tag */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-gold-400/40 text-gold-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-lg pointer-events-none">
                <Sparkles className="w-3.5 h-3.5" />
                <span>После</span>
              </div>
            </div>

            {/* BEFORE Layer (Clipped cleanly with CSS clip-path — zero squishing!) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {activeCase.id === 'paint' ? (
                /* Symmetric mirror of the swirled left half of before-after-paint.jpg for a seamless full-hood swirled surface */
                <div className="w-full h-full grid grid-cols-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={activeCase.image}
                      alt="До полировки (левая сторона)"
                      draggable={false}
                      className="w-[200%] max-w-none h-full object-cover object-left"
                    />
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={activeCase.image}
                      alt="До полировки (правая сторона)"
                      draggable={false}
                      className="w-[200%] max-w-none h-full object-cover object-left -scale-x-100"
                    />
                  </div>
                </div>
              ) : activeCase.id === 'headlights' ? (
                <div className="relative w-full h-full">
                  <img
                    src={activeCase.image}
                    alt={`До: ${activeCase.name}`}
                    draggable={false}
                    className="w-full h-full object-cover object-center filter sepia-[0.42] saturate-[0.65] contrast-[0.75] brightness-[0.88] blur-[1.4px]"
                  />
                  <div className="absolute inset-0 bg-amber-100/15 mix-blend-screen" />
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <img
                    src={activeCase.image}
                    alt={`До: ${activeCase.name}`}
                    draggable={false}
                    className="w-full h-full object-cover object-center filter saturate-[0.55] contrast-[0.78] brightness-[1.12] sepia-[0.2]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-amber-900/20" />
                </div>
              )}

              {/* "ДО" Tag */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/20 text-slate-200 text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-lg">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>До</span>
              </div>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-white via-gold-400 to-white shadow-[0_0_15px_rgba(222,184,65,0.9)] z-30 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0a0d14] border-2 border-gold-400 flex items-center justify-center shadow-[0_0_25px_rgba(222,184,65,0.7)]">
                <ArrowLeftRight className="w-4 h-4 text-gold-400" />
              </div>
            </div>

            {/* Bottom prompt */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] sm:text-[11px] text-slate-300 pointer-events-none z-20 flex items-center gap-2 whitespace-nowrap">
              <Sliders className="w-3.5 h-3.5 text-gold-400" />
              <span>Потяните ползунок влево и вправо</span>
            </div>
          </div>

          {/* Description Card Below Comparison */}
          <div className="mt-8 p-6 rounded-2xl bg-[#0c1017] border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                  {activeCase.car}
                </span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs text-slate-400">{activeCase.service}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5 text-xs">
                <div>
                  <span className="text-amber-400/90 block mb-1 font-semibold uppercase text-[10px] tracking-wider">
                    Состояние до:
                  </span>
                  <p className="text-slate-300 leading-relaxed">{activeCase.beforeDesc}</p>
                </div>
                <div>
                  <span className="text-emerald-400 block mb-1 font-semibold uppercase text-[10px] tracking-wider">
                    Результат после:
                  </span>
                  <p className="text-slate-300 leading-relaxed">{activeCase.afterDesc}</p>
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
