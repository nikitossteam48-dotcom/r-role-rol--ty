import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, MessageSquare, Phone, Clock, Send, ShieldCheck } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

interface ContactsProps {
  onOpenBooking: () => void;
}

export const Contacts: React.FC<ContactsProps> = ({ onOpenBooking }) => {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(STUDIO_CONFIG.address.full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contacts" className="relative py-24 sm:py-32 bg-[#07080a] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-400/30 bg-gold-400/5 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Локация и связь</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-wide">
            Контакты студии <span className="text-gold-gradient">ZEUS</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Ждем вас в нашем закрытом детейлинг-боксе. Для максимального внимания к вашему автомобилю приём осуществляется по предварительной записи.
          </p>
        </div>

        {/* 2-Column Grid: Contacts Info on Left, Interactive Map on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Details & Route Buttons */}
          <div className="lg:col-span-5 space-y-6">
            {/* Address Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1017] border border-white/10 luxury-card-hover">
              <span className="text-[10px] font-bold tracking-widest uppercase text-gold-400 block mb-2">
                Адрес студии
              </span>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                    {STUDIO_CONFIG.name}
                  </h3>
                  <button
                    onClick={copyAddress}
                    className="mt-2 group flex items-center gap-2 text-base sm:text-lg text-slate-200 hover:text-gold-300 transition-colors text-left"
                    title="Нажмите, чтобы скопировать адрес"
                  >
                    <span className="font-semibold underline decoration-gold-400/50 underline-offset-4">
                      {STUDIO_CONFIG.address.street}
                    </span>
                    <span className="p-1 rounded-md bg-white/5 border border-white/10 group-hover:border-gold-400/50">
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-400 group-hover:text-gold-400" />
                      )}
                    </span>
                  </button>
                  {copied && (
                    <span className="text-[11px] text-emerald-400 block mt-1">
                      Адрес скопирован в буфер обмена!
                    </span>
                  )}
                  <p className="mt-2 text-xs text-slate-400">
                    {STUDIO_CONFIG.address.note}
                  </p>
                </div>
              </div>

              {/* Route Buttons */}
              <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-medium text-slate-400 block uppercase tracking-wider">
                  Построить маршрут:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={STUDIO_CONFIG.address.routeLinks.yandex}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#141824] hover:bg-[#1a2133] border border-white/10 hover:border-gold-400/40 text-center text-xs font-semibold text-slate-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-gold-400" />
                    <span>Яндекс</span>
                  </a>
                  <a
                    href={STUDIO_CONFIG.address.routeLinks.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#141824] hover:bg-[#1a2133] border border-white/10 hover:border-gold-400/40 text-center text-xs font-semibold text-slate-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-gold-400" />
                    <span>Google</span>
                  </a>
                  <a
                    href={STUDIO_CONFIG.address.routeLinks.twoGis}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#141824] hover:bg-[#1a2133] border border-white/10 hover:border-gold-400/40 text-center text-xs font-semibold text-slate-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5 text-gold-400" />
                    <span>2GIS</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours & Direct Contact Card */}
            <div className="p-6 rounded-2xl bg-[#0c1017] border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gold-400/10 text-gold-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    График работы
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {STUDIO_CONFIG.contacts.workingHours}
                  </span>
                </div>
              </div>

              {/* Messengers or Online Booking architecture */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                {STUDIO_CONFIG.contacts.telegram ? (
                  <a
                    href={`https://t.me/${STUDIO_CONFIG.contacts.telegram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-[#229ED9]/20 hover:bg-[#229ED9]/30 border border-[#229ED9]/40 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                  >
                    <Send className="w-4 h-4 text-[#229ED9]" />
                    <span>Написать в Telegram</span>
                  </a>
                ) : (
                  <button
                    onClick={onOpenBooking}
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(222,184,65,0.3)] hover:brightness-110 transition-all flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Записаться онлайн / Уточнить детали</span>
                  </button>
                )}

                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>
                    Подключение прямого номера телефона или Telegram настраивается в файле конфига <code>studio.ts</code>.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Dark Luxury Interactive Map Box */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0b0e16] shadow-2xl h-[420px] sm:h-[480px]">
              {/* Dark stylized Map canvas / view */}
              <iframe
                title="Карта расположения ZEUS DETAILING"
                src={`https://yandex.ru/map-widget/v1/?ll=${STUDIO_CONFIG.address.coords.lng}%2C${STUDIO_CONFIG.address.coords.lat}&z=15&pt=${STUDIO_CONFIG.address.coords.lng}%2C${STUDIO_CONFIG.address.coords.lat},pm2grm`}
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-[1.2] opacity-85 hover:opacity-100 transition-opacity"
                loading="lazy"
              />

              {/* Custom Studio Floating Pin Card */}
              <div className="absolute top-4 left-4 p-4 rounded-xl bg-[#07080a]/90 backdrop-blur-md border border-gold-400/40 shadow-xl max-w-xs pointer-events-none">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-400 animate-ping" />
                  <span className="font-display font-bold text-xs text-white">
                    {STUDIO_CONFIG.name}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">
                  {STUDIO_CONFIG.address.street}
                </p>
                <span className="text-[10px] text-gold-400 font-medium block mt-1">
                  Закрытый детейлинг-бокс
                </span>
              </div>

              {/* Floating Fullscreen / Route launcher on Map */}
              <div className="absolute bottom-4 right-4">
                <a
                  href={STUDIO_CONFIG.address.routeLinks.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-black/90 backdrop-blur-md border border-white/20 hover:border-gold-400 text-xs text-white hover:text-gold-300 flex items-center gap-2 shadow-2xl transition-all"
                >
                  <Navigation className="w-3.5 h-3.5 text-gold-400" />
                  <span>Открыть в навигаторе</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
