import React from 'react';
import { Zap, MapPin, Clock, ArrowUp } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050608] border-t border-white/10 pt-16 pb-24 sm:pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-dark-800 border border-gold-400/40 text-gold-400">
                <Zap className="w-5 h-5 fill-gold-400/20" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-black tracking-widest text-white leading-none">
                  ZEUS
                </span>
                <span className="text-[9px] tracking-[0.3em] font-semibold text-gold-400 uppercase leading-tight">
                  DETAILING
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Премиальная детейлинг-студия. Искусство восстановления, прецизионная полировка кузова и долговременная защита автомобилей высшего класса.
            </p>

            <div className="pt-2 text-[11px] text-slate-500">
              Локация: {STUDIO_CONFIG.address.street}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-200 block">
              Навигация
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-gold-400 transition-colors">О студии</a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">Услуги детейлинга</a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-gold-400 transition-colors">Результаты До и После</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold-400 transition-colors">Галерея работ</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-gold-400 transition-colors">Почему выбирают нас</a>
              </li>
              <li>
                <a href="#contacts" className="hover:text-gold-400 transition-colors">Контакты и карта</a>
              </li>
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-200 block">
              Студия на Клара Цеткин
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{STUDIO_CONFIG.address.full}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">{STUDIO_CONFIG.contacts.workingHours}</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={STUDIO_CONFIG.address.routeLinks.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[11px] transition-colors"
              >
                <span>Проложить маршрут в Яндекс Навигаторе</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {STUDIO_CONFIG.name}. Все права защищены.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-gold-400 transition-colors"
          >
            <span>Наверх</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
