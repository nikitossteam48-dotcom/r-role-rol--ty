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
  const logoRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const lightBarsRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Initial state
      gsap.set(logoRef.current, { opacity: 0, scale: 0.8, y: -20 });
      gsap.set(carRef.current, { opacity: 0, scale: 1.1, filter: "brightness(0.2) contrast(1.2)" });
      gsap.set(titleRef.current, { opacity: 0, y: 30 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 20 });
      gsap.set(buttonsRef.current, { opacity: 0, y: 20 });
      gsap.set(lightBarsRef.current, { opacity: 0, scaleY: 0 });
      gsap.set(specsRef.current, { opacity: 0 });

      // Step 1: Studio ceiling lightbars turn on with flicker
      tl.to(lightBarsRef.current, {
        opacity: 0.8,
        scaleY: 1,
        duration: 0.9,
        ease: "power2.inOut",
      })
      // Step 2: Zeus Detailing emblem reveals with golden aura
      .to(logoRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.1,
      }, "-=0.4")
      // Step 3: Luxury Porsche GT3 RS emerges from the dark
      .to(carRef.current, {
        opacity: 1,
        scale: 1,
        filter: "brightness(1) contrast(1.05)",
        duration: 1.8,
        ease: "power2.out",
      }, "-=0.6")
      // Step 4: Headlines and CTAs appear with precision
      .to(titleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
      }, "-=0.8")
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
      }, "-=0.5")
      .to(buttonsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.6,
      }, "-=0.4")
      .to(specsRef.current, {
        opacity: 1,
        duration: 0.8,
      }, "-=0.2");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between items-center bg-[#07080a] overflow-hidden pt-24 pb-12 select-none"
    >
      {/* Detailing Studio Ceiling LED Grid Lights (Cinematic Studio Rig) */}
      <div
        ref={lightBarsRef}
        className="absolute top-0 left-0 right-0 h-44 pointer-events-none z-10 flex justify-around opacity-75 origin-top px-8 max-w-6xl mx-auto"
      >
        <div className="w-[1px] h-32 bg-gradient-to-b from-white via-gold-300/40 to-transparent shadow-[0_0_15px_#deb841]" />
        <div className="w-[1.5px] h-40 bg-gradient-to-b from-white via-white/80 to-transparent shadow-[0_0_20px_#fff]" />
        <div className="w-[2px] h-44 bg-gradient-to-b from-gold-300 via-gold-400 to-transparent shadow-[0_0_25px_#deb841]" />
        <div className="w-[1.5px] h-40 bg-gradient-to-b from-white via-white/80 to-transparent shadow-[0_0_20px_#fff]" />
        <div className="w-[1px] h-32 bg-gradient-to-b from-white via-gold-300/40 to-transparent shadow-[0_0_15px_#deb841]" />
      </div>

      {/* Atmospheric Radial Studio Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[500px] bg-gradient-to-b from-gold-500/10 via-amber-600/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#07080a_95%)] pointer-events-none z-10" />

      {/* Top Branding Reveal (Logo + Tag) */}
      <div
        ref={logoRef}
        className="flex flex-col items-center text-center mt-4 sm:mt-6 z-20 px-4"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold-400/30 bg-black/60 backdrop-blur-md mb-3 shadow-[0_0_15px_rgba(222,184,65,0.15)]">
          <Zap className="w-3.5 h-3.5 text-gold-400" />
          <span className="text-[11px] font-semibold tracking-super-wide uppercase text-gold-300">
            ПРЕМИАЛЬНЫЙ ДЕТЕЙЛИНГ • {STUDIO_CONFIG.address.street}
          </span>
        </div>
      </div>

      {/* Centerpiece: Emergence of Obsidian Black Supercar from darkness */}
      <div className="relative w-full max-w-6xl mx-auto px-4 my-auto flex flex-col items-center z-10">
        <div
          ref={carRef}
          className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[58vh] rounded-2xl overflow-hidden flex items-center justify-center group shadow-2xl"
        >
          {/* Real AI Generated Obsidian Porsche GT3 RS in High-End Detailing Studio */}
          <img
            src="./images/hero-porsche.jpg"
            alt="ZEUS DETAILING — Искусство Совершенства Автомобиля"
            className="w-full h-full object-cover object-center transform transition-transform duration-1000 scale-[1.01]"
            loading="eager"
          />

          {/* Cinematic Vignette & Bottom Ground Shadow Blend */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/80 via-transparent to-[#07080a]/80" />
          
          {/* Subtle Dynamic Light Sweep Highlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-400/5 to-transparent pointer-events-none" />

          {/* Micro-badge overlay on car image */}
          <div className="absolute bottom-4 left-6 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Приём автомобилей в работу по предварительной записи</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="text-center mt-6 sm:mt-8 max-w-4xl mx-auto relative z-20">
          <h1
            ref={titleRef}
            className="font-display font-black tracking-wider text-2xl sm:text-4xl md:text-5xl lg:text-6xl uppercase leading-tight text-white drop-shadow-md"
          >
            ZEUS DETAILING
            <span className="block mt-2 text-base sm:text-xl md:text-2xl font-bold tracking-[0.25em] text-gold-gradient font-sans">
              ИСКУССТВО СОВЕРШЕНСТВА АВТОМОБИЛЯ
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-4 text-xs sm:text-base md:text-lg text-slate-300 font-light max-w-2xl mx-auto tracking-wide"
          >
            {STUDIO_CONFIG.subtagline}
          </p>

          {/* CTA Buttons */}
          <div
            ref={buttonsRef}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
          >
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-black font-extrabold text-xs sm:text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(222,184,65,0.4)] hover:shadow-[0_0_45px_rgba(222,184,65,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 group"
            >
              <span>Записаться</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreServices}
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 hover:border-gold-400/60 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md text-white font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <span>Наши услуги</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform text-gold-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Key Guarantees and Scroll Down prompt */}
      <div
        ref={specsRef}
        className="w-full max-w-6xl mx-auto px-6 mt-10 z-20 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 gap-4 text-slate-400 text-xs"
      >
        <div className="flex items-center gap-6 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gold-400" />
            <span>Сохранение заводского лака</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Хирургическая чистота бокса</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-gold-400" />
            <span>Премиальная автохимия</span>
          </div>
        </div>

        <a
          href="#about"
          className="flex items-center gap-2 text-slate-400 hover:text-gold-300 transition-colors uppercase tracking-widest text-[10px]"
        >
          <span>Листайте вниз</span>
          <ChevronDown className="w-3.5 h-3.5 text-gold-400 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
