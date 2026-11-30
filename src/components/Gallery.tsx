import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/gallery';
import { Sparkles, Maximize2, X, ChevronRight, Check } from 'lucide-react';

interface GalleryProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Портфолио студии</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
              Наши работы <span className="text-gold-gradient">ZEUS</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-light">
              Галерея автомобилей премиум-класса, прошедших полный цикл детейлинга, полировки и нанесения защитных покрытий в нашей студии на Клара Цеткин, 53.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Все работы' },
              { id: 'paint', label: 'Полировка & Керамика' },
              { id: 'ppf', label: 'Плёнка PPF' },
              { id: 'interior', label: 'Салон' },
              { id: 'macro', label: 'Детали & Оптика' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === tab.id
                    ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black shadow-[0_0_15px_rgba(222,184,65,0.3)]'
                    : 'bg-[#10141d] text-slate-300 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#0e121a] border border-white/10 cursor-pointer luxury-card-hover aspect-[4/3]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                loading="lazy"
              />

              {/* Hover Dark Overlay & Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Badges on card */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-wider uppercase text-gold-400">
                  {item.categoryLabel}
                </span>

                <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:text-gold-400 group-hover:border-gold-400/50 transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Bottom text */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[11px] font-medium text-slate-400 block mb-1">
                  {item.vehicle}
                </span>
                <h3 className="text-sm font-bold text-white group-hover:text-gold-300 transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-[#0c1017] border border-white/20 shadow-2xl flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 border border-white/20 text-white hover:text-gold-400 hover:border-gold-400 transition-colors"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="lg:w-2/3 relative aspect-[16/10] bg-black">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Modal Info */}
            <div className="lg:w-1/3 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-gold-400/10 border border-gold-400/30 text-[10px] font-semibold tracking-widest uppercase text-gold-400 inline-block mb-3">
                  {activeItem.categoryLabel}
                </span>

                <h3 className="font-display text-xl font-bold text-white leading-tight">
                  {activeItem.vehicle}
                </h3>
                <h4 className="text-sm font-semibold text-gold-300 mt-1">
                  {activeItem.title}
                </h4>

                <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeItem.description}
                </p>

                <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase tracking-widest">
                    Стандарты работы:
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>Премиальная линейка материалов</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>Финишный контроль световым спектром</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => {
                    const item = activeItem;
                    setActiveItem(null);
                    onOpenBooking(item.vehicle + ": " + item.title);
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(222,184,65,0.3)] hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <span>Хочу такой же результат</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
