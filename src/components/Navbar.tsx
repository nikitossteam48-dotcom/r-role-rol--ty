import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, ChevronRight, Zap, Calculator } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

interface NavbarProps {
  onOpenBooking: () => void;
  onScrollToCalculator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onScrollToCalculator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "О студии", href: "#about" },
    { name: "Услуги и цены", href: "#services" },
    { name: "Пакеты", href: "#packages" },
    { name: "Калькулятор", href: "#calculator" },
    { name: "До и После", href: "#before-after" },
    { name: "Регламент", href: "#process" },
    { name: "Работы", href: "#gallery" },
    { name: "Контакты", href: "#contacts" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#07080a]/92 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#07080a]/95 via-[#07080a]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="ZEUS DETAILING Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-dark-800 to-dark-900 border border-gold-400/40 shadow-[0_0_15px_rgba(222,184,65,0.25)] group-hover:border-gold-400 transition-all duration-300">
              <Zap className="w-5 h-5 text-gold-400 fill-gold-400/20 transform group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gold-400/10 rounded-lg blur-sm -z-10 group-hover:bg-gold-400/20 transition-all" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-black tracking-widest text-white leading-none group-hover:text-gold-300 transition-colors">
                ZEUS
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] font-semibold text-gold-400 uppercase leading-tight">
                DETAILING
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xs font-medium tracking-wider uppercase text-slate-300 hover:text-gold-400 transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-gold-400 to-amber-200 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={onScrollToCalculator}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-gold-300 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-gold-400" />
              <span>Расчет</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full border border-gold-400/50 bg-gradient-to-r from-gold-500/20 to-gold-400/10 hover:from-gold-500 hover:to-gold-400 transition-all duration-300 shadow-[0_0_20px_rgba(222,184,65,0.15)] hover:shadow-[0_0_25px_rgba(222,184,65,0.4)]"
            >
              <span className="relative z-10 text-xs font-bold tracking-widest uppercase text-white group-hover:text-black transition-colors duration-300 flex items-center gap-2">
                <span>Записаться</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center gap-2.5 xl:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 rounded-full border border-gold-400/50 bg-gold-400/15 text-[11px] font-bold tracking-wider text-gold-300"
            >
              Запись
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 xl:hidden transition-all duration-500 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto backdrop-blur-xl bg-[#07080a]/98'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full justify-between pt-24 pb-8 px-6 overflow-y-auto">
          <div className="flex flex-col gap-5">
            <div className="text-[10px] tracking-widest uppercase text-gold-400/70 border-b border-white/10 pb-2">
              Навигация по студии
            </div>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-base font-semibold tracking-wider uppercase text-slate-200 hover:text-gold-400 transition-colors flex items-center justify-between py-1"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gold-400/60" />
              </a>
            ))}
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
              <span>{STUDIO_CONFIG.address.street}</span>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-black font-extrabold tracking-widest uppercase text-xs shadow-[0_0_25px_rgba(222,184,65,0.4)]"
            >
              Записаться на детейлинг
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
