import React, { useEffect, useRef } from 'react';
import { ChevronDown, Shield, Sparkles, ArrowRight, Zap } from 'lucide-react';
import gsap from 'gsap';
import { STUDIO_CONFIG } from '../config/studio';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreServices }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const introCurtainRef = useRef<HTMLDivElement>(null);
  const introLogoRef = useRef<HTMLDivElement>(null);
  const carImgRef = useRef<HTMLImageElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Cinematic intro: black curtain -> ZEUS logo flash -> curtain lifts -> car emerges from darkness
      tl.fromTo(
        introLogoRef.current,
        { opacity: 0, scale: 0.9, letterSpacing: '0.18em' },
        { opacity: 1, scale: 1, letterSpacing: '0.35em', duration: 0.75, ease: 'power2.out' }
      )
      .to(introLogoRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.45,
        ease: 'power2.in',
      }, '+=0.15')
      .to(introCurtainRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          if (introCurtainRef.current) {
            introCurtainRef.current.style.display = 'none';
          }
        },
      }, '-=0.2')
      .fromTo(
        carImgRef.current,
        { scale: 1.12, filter: 'brightness(0.25) contrast(1.2)' },
        { scale: 1.02, filter: 'brightness(0.95) contrast(1.06)', duration: 1.6, ease: 'power2.out' },
        '-=0.75'
      )
      .fromTo(
        badgeRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.65 },
        '-=1.0'
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.85'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65 },
        '-=0.55'
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.45'
      )
      .fromTo(
        specsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.3'
      );

      // Subtle scroll parallax zoom on the hero car
      if (carImgRef.current && heroRef.current) {
        gsap.to(carImgRef.current, {
          yPercent: 10,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#07080a] overflow-hidden select-none"
    >
      {/* Cinematic Opening Curtain (Black Screen -> ZEUS Logo Reveal) */}
      <div
        ref={introCurtainRef}
        className="fixed inset-0 z-[60] bg-[#050608] flex items-center justify-center pointer-events-none"
      >
        <div ref={introLogoRef} className="flex flex-col items-center text-center px-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-dark-800 to-dark-950 border border-gold-400/60 flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(222,184,65,0.4)]">
            <Zap className="w-7 h-7 text-gold-400 fill-gold-400/30" />
          </div>
          <span className="font-display text-3xl sm:text-5xl font-black text-white uppercase">
            ZEUS DETAILING
          </span>
          <span className="mt-2 h-[1px] w-28 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
        </div>
      </div>

      {/* Full-bleed Background Hero Supercar */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={carImgRef}
          src="./images/hero-porsche.jpg"
          alt="ZEUS DETAILING — Чёрный Porsche 911 GT3 RS в студии детейлинга"
          className="w-full h-full object-cover object-[58%_45%] sm:object-center will-change-transform"
          loading="eager"
        />
        {/* Luxury Studio Vignettes & Contrast Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07080a]/85 via-[#07080a]/30 to-[#07080a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/90 via-[#07080a]/40 to-[#07080a]/75" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#07080a] via-[#07080a]/80 to-transparent" />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 sm:h-24 shrink-0" />

      {/* Main Editorial Content Overlay */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto pt-8 sm:pt-12 pb-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-400/40 bg-black/65 backdrop-blur-md mb-5 shadow-[0_0_20px_rgba(222,184,65,0.18)]"
        >
          <Zap className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-gold-300">
            ПРЕМИАЛЬНЫЙ ДЕТЕЙЛИНГ • {STUDIO_CONFIG.address.street}
          </span>
        </div>

        <h1
          ref={titleRef}
          className="font-display font-black tracking-wider text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[1.05] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] max-w-4xl"
        >
          ZEUS DETAILING
          <span className="block mt-3 text-base sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.22em] text-gold-gradient font-sans">
            ИСКУССТВО СОВЕРШЕНСТВА АВТОМОБИЛЯ
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-5 text-sm sm:text-base md:text-lg text-slate-200 font-light max-w-xl tracking-wide leading-relaxed drop-shadow"
        >
          {STUDIO_CONFIG.subtagline}
        </p>

        {/* CTA Buttons */}
        <div
          ref={buttonsRef}
          className="mt-8 sm:mt-10 w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(222,184,65,0.45)] hover:shadow-[0_0_45px_rgba(222,184,65,0.75)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <span>Записаться</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/25 hover:border-gold-400/70 bg-black/50 hover:bg-black/75 backdrop-blur-md text-white font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>Наши услуги</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform text-gold-400" />
          </button>
        </div>
      </div>

      {/* Bottom Trust Strip & Scroll Prompt */}
      <div
        ref={specsRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-300 text-xs"
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Сохранение заводского лака</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Хирургическая чистота бокса</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Zap className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Премиальные составы PPF и 9H</span>
          </div>
        </div>

        <a
          href="#about"
          className="flex items-center gap-2 text-slate-300 hover:text-gold-300 transition-colors uppercase tracking-widest text-[10px]"
        >
          <span>Листайте вниз</span>
          <ChevronDown className="w-3.5 h-3.5 text-gold-400 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
