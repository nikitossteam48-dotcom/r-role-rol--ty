import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Packages } from './components/Packages';
import { Calculator } from './components/Calculator';
import { BeforeAfter } from './components/BeforeAfter';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Gallery } from './components/Gallery';
import { WhyUs } from './components/WhyUs';
import { Faq } from './components/Faq';
import { Contacts } from './components/Contacts';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { BookingModal, BookingModalInitialData } from './components/BookingModal';
import { ServiceModal } from './components/ServiceModal';
import { CustomCursor } from './components/CustomCursor';
import { MobileQuickBar } from './components/MobileQuickBar';
import { AmbientParticles } from './components/AmbientParticles';

import { ServiceItem } from './data/services';
import { CarClassId, PackageOffer } from './data/pricing';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [currentClass, setCurrentClass] = useState<CarClassId>('class1');
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [bookingData, setBookingData] = useState<BookingModalInitialData | null>(null);
  const [detailsService, setDetailsService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    // GSAP ScrollTrigger Animations for smooth luxury reveals
    const sections = document.querySelectorAll('section:not(#hero)');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0.9, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, []);

  const handleOpenBooking = (title?: string, price?: number) => {
    setBookingData({
      title,
      price,
      carClassId: currentClass
    });
    setBookingOpen(true);
  };

  const handleSelectService = (service: ServiceItem, mode: 'book' | 'inquiry') => {
    const price = service.prices[currentClass];
    setBookingData({
      serviceId: service.id,
      title: `${service.title} (${service.subtitle})`,
      price,
      carClassId: currentClass
    });
    setBookingOpen(true);
  };

  const handleSelectPackage = (pkg: PackageOffer) => {
    const price = pkg.prices[currentClass];
    setBookingData({
      serviceId: pkg.id,
      title: `Пакет: ${pkg.name}`,
      price,
      carClassId: currentClass
    });
    setBookingOpen(true);
  };

  const handleBookCustomEstimate = (summary: {
    carClass: string;
    services: string[];
    totalPrice: number;
    estimatedDays: string;
  }) => {
    setBookingData({
      serviceId: 'custom',
      title: `Индивидуальный комплекс (${summary.carClass})`,
      price: summary.totalPrice,
      carClassId: currentClass,
      customDetails: summary
    });
    setBookingOpen(true);
  };

  const handleScrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080a] text-white selection:bg-gold-400 selection:text-black overflow-x-hidden">
      {/* Dynamic Golden Ambient Particles Canvas */}
      <AmbientParticles />

      {/* Luxury Custom Cursor for desktop */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onScrollToCalculator={handleScrollToCalculator}
      />

      <main>
        {/* 1. Cinematic Hero Screen */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        {/* 2. About Studio & Philosophy */}
        <About />

        {/* 3. Services with Car Class Switcher & Real Pricing */}
        <Services
          currentClass={currentClass}
          onClassChange={setCurrentClass}
          onSelectService={handleSelectService}
          onOpenDetails={(service) => setDetailsService(service)}
          onScrollToCalculator={handleScrollToCalculator}
        />

        {/* 4. Comprehensive Luxury Packages */}
        <Packages
          currentClass={currentClass}
          onSelectPackage={handleSelectPackage}
        />

        {/* 5. Interactive Detailing Cost Calculator */}
        <Calculator
          currentClass={currentClass}
          onClassChange={setCurrentClass}
          onBookCustomEstimate={handleBookCustomEstimate}
        />

        {/* 6. Interactive Before & After Transformation Slider */}
        <BeforeAfter onOpenBooking={() => handleOpenBooking("Восстановление ЛКП До и После")} />

        {/* 7. 5-Stage Surgical Reglement Timeline */}
        <ProcessTimeline />

        {/* 8. Portfolio / Our Works Gallery with Lightbox */}
        <Gallery onOpenBooking={(vehicle) => handleOpenBooking(vehicle)} />

        {/* 9. Why Choose ZEUS DETAILING (5 Pillars) */}
        <WhyUs />

        {/* 10. Frequently Asked Questions (FAQ) */}
        <Faq />

        {/* 11. Contacts, Clara Tsetkin 53 & Interactive Map */}
        <Contacts onOpenBooking={() => handleOpenBooking()} />

        {/* 12. Final Screen Supercar Hero CTA */}
        <FinalCta onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating Quick-Bar */}
      <MobileQuickBar onOpenBooking={() => handleOpenBooking()} />

      {/* Luxury Booking Dialog Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialData={bookingData}
      />

      {/* Detailed Service Specification Modal */}
      <ServiceModal
        service={detailsService}
        onClose={() => setDetailsService(null)}
        onBook={(s) => handleSelectService(s, 'book')}
      />
    </div>
  );
}

export default App;
