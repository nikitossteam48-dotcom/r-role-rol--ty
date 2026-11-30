import React from 'react';
import { MapPin, Calendar, Navigation, Phone } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

interface MobileQuickBarProps {
  onOpenBooking: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden p-3 bg-[#07080a]/95 backdrop-blur-xl border-t border-white/10 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2">
        <a
          href={STUDIO_CONFIG.address.routeLinks.yandex}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 active:scale-95 transition-transform flex items-center justify-center shrink-0"
          aria-label="Маршрут на карте"
          title="Маршрут"
        >
          <Navigation className="w-5 h-5 text-gold-400" />
        </a>

        <button
          onClick={onOpenBooking}
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(222,184,65,0.4)] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Записаться в студию</span>
        </button>
      </div>
    </div>
  );
};
