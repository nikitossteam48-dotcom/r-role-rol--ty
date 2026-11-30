import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Shield, Calendar, Car, Phone, User, MessageSquare, Send, Sparkles, Tag, Clock } from 'lucide-react';
import { SERVICES } from '../data/services';
import { STUDIO_CONFIG } from '../config/studio';
import { CAR_CLASSES, CarClassId } from '../data/pricing';

export interface BookingModalInitialData {
  serviceId?: string;
  title?: string;
  price?: number;
  carClassId?: CarClassId;
  customDetails?: {
    services: string[];
    totalPrice: number;
    estimatedDays: string;
  };
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: BookingModalInitialData | null;
}

const CAR_BRANDS = [
  "Porsche",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Lamborghini",
  "Ferrari",
  "Rolls-Royce / Bentley",
  "Range Rover",
  "Lexus",
  "Другая марка"
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialData
}) => {
  const [selectedService, setSelectedService] = useState<string>(initialData?.serviceId || "ceramic");
  const [selectedBrand, setSelectedBrand] = useState<string>("Porsche");
  const [carModel, setCarModel] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [contact, setContact] = useState<string>("");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (initialData?.serviceId) {
      setSelectedService(initialData.serviceId);
    }
    if (initialData?.title) {
      setNotes(`Выбрано: ${initialData.title}${initialData.price ? ` (${new Intl.NumberFormat('ru-RU').format(initialData.price)} ₽)` : ''}`);
    }
    if (initialData?.customDetails) {
      setNotes(`Индивидуальный расчет: ${initialData.customDetails.services.join(', ')} — Итого: ${new Intl.NumberFormat('ru-RU').format(initialData.customDetails.totalPrice)} ₽ (${initialData.customDetails.estimatedDays})`);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full rounded-2xl bg-[#0c1017] border border-white/20 shadow-2xl p-6 sm:p-8 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-[11px] font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Онлайн-бронирование бокса</span>
              </div>
              <h3 className="font-display text-2xl font-black uppercase text-white tracking-wide">
                Запись в ZEUS DETAILING
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Студия на <strong className="text-white">{STUDIO_CONFIG.address.street}</strong>. Индивидуальный бокс с видеоконтролем.
              </p>
            </div>

            {/* Selected package or estimate summary notice */}
            {initialData?.customDetails && (
              <div className="mb-5 p-4 rounded-xl bg-gold-400/10 border border-gold-400/30 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-gold-300">
                  <span>Расчет из калькулятора</span>
                  <span className="text-sm font-black font-display">
                    {new Intl.NumberFormat('ru-RU').format(initialData.customDetails.totalPrice)} ₽
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 line-clamp-2">
                  {initialData.customDetails.services.join(' • ')}
                </p>
                <div className="text-[10px] text-slate-400">
                  Срок: {initialData.customDetails.estimatedDays}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Услуга или комплекс:
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors"
                >
                  <optgroup label="Отдельные услуги">
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-[#0c1017] text-white">
                        {s.title} ({s.subtitle})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Комплексные пакеты">
                    <option value="pkg-new-car" className="bg-[#0c1017] text-white">
                      Пакет: Новый Автомобиль (New Car Protection)
                    </option>
                    <option value="pkg-total-armor" className="bg-[#0c1017] text-white">
                      Пакет: Total Armor (Абсолютная Защита)
                    </option>
                    <option value="pkg-revival" className="bg-[#0c1017] text-white">
                      Пакет: Revival & Gloss (Возрождение и Глянец)
                    </option>
                  </optgroup>
                  <option value="custom" className="bg-[#0c1017] text-white">
                    Индивидуальный расчет по калькулятору
                  </option>
                </select>
              </div>

              {/* Car Brand & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Марка автомобиля:
                  </label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors"
                  >
                    {CAR_BRANDS.map((brand) => (
                      <option key={brand} value={brand} className="bg-[#0c1017] text-white">
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Модель / Год выпуска:
                  </label>
                  <input
                    type="text"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    placeholder="Например: 911 GT3 RS / 2024"
                    className="w-full px-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Contact info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Ваше имя:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Имя владельца"
                      className="w-full pl-9 pr-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors placeholder:text-slate-500"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Телефон для связи:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+7 (___) ___-__-__"
                      className="w-full pl-9 pr-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors placeholder:text-slate-500"
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  </div>
                </div>
              </div>

              {/* Date & Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Желаемая дата визита:
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors"
                    />
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Комментарий / особые пожелания:
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Пожелания по автомобилю"
                    className="w-full px-3.5 py-3 rounded-xl bg-[#141824] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-gold-400 transition-colors placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(222,184,65,0.4)] hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Забронировать время в студии</span>
                </button>
              </div>

              {/* Confidentiality note */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
                <Shield className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <span>Фиксация даты и бронирование закрытого бокса</span>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-8 px-4">
            <div className="w-16 h-16 rounded-full bg-gold-400/20 border-2 border-gold-400 text-gold-400 flex items-center justify-center mx-auto mb-5 shadow-[0_0_25px_rgba(222,184,65,0.4)]">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h3 className="font-display text-2xl font-black uppercase text-white tracking-wide">
              Время успешно забронировано!
            </h3>

            <p className="mt-3 text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Спасибо, <span className="text-white font-semibold">{name || "уважаемый клиент"}</span>. Бокс забронирован для вашего автомобиля. Мастер студии свяжется с вами по номеру <strong className="text-gold-300">{contact}</strong> для подтверждения деталей приёма на <strong className="text-white">{STUDIO_CONFIG.address.street}</strong>.
            </p>

            <div className="mt-6 p-4 rounded-xl bg-[#141824] border border-white/10 text-xs text-left max-w-md mx-auto space-y-1.5">
              <div className="text-[10px] uppercase font-bold tracking-wider text-gold-400">
                Детали бронирования:
              </div>
              <div className="text-slate-300">
                • Автомобиль: <span className="text-white font-medium">{selectedBrand} {carModel}</span>
              </div>
              <div className="text-slate-300">
                • Выбранная услуга: <span className="text-white font-medium">{selectedService}</span>
              </div>
              <div className="text-slate-300">
                • Студия: <span className="text-white font-medium">{STUDIO_CONFIG.address.street}</span>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={handleReset}
                className="py-3 px-8 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Вернуться на сайт
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
