import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { Gallery } from './components/Gallery';
import { WhyUs } from './components/WhyUs';
import { Contacts } from './components/Contacts';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ServiceModal } from './components/ServiceModal';
import { CustomCursor } from './components/CustomCursor';
import { MobileQuickBar } from './components/MobileQuickBar';

import { ServiceItem } from './data/services';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedServiceName, setSelectedServiceName] = useState<string | undefined>(undefined);
  const [inquiryMode, setInquiryMode] = useState<boolean>(false);
  const [detailsService, setDetailsService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    // GSAP ScrollTrigger Animations for smooth luxury reveals
    const sections = document.querySelectorAll('section:not(#hero)');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0.85, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, []);

  const handleOpenBooking = (serviceName?: string) => {
    setSelectedServiceId(undefined);
    setSelectedServiceName(serviceName);
    setInquiryMode(false);
    setBookingOpen(true);
  };

  const handleSelectService = (service: ServiceItem, mode: 'book' | 'inquiry') => {
    setSelectedServiceId(service.id);
    setSelectedServiceName(service.title);
    setInquiryMode(mode === 'inquiry');
    setBookingOpen(true);
  };

  const handleOpenDetails = (service: ServiceItem) => {
    setDetailsService(service);
  };

  const handleBookFromDetails = (service: ServiceItem) => {
    setSelectedServiceId(service.id);
    setSelectedServiceName(service.title);
    setInquiryMode(false);
    setBookingOpen(true);
  };

  const handleExploreServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080a] text-white selection:bg-gold-400 selection:text-black">
      {/* Luxury Custom Cursor for desktop */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main>
        {/* Section 1: Cinematic Hero */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        {/* Section 2: About Studio */}
        <About />

        {/* Section 3: Services Cards & Pricing Inquiry */}
        <Services
          onSelectService={handleSelectService}
          onOpenDetails={handleOpenDetails}
        />

        {/* Section 4: Interactive Before & After Transformation */}
        <BeforeAfter onOpenBooking={() => handleOpenBooking("Восстановление ЛКП До и После")} />

        {/* Section 5: Portfolio / Our Works Gallery */}
        <Gallery onOpenBooking={(vehicle) => handleOpenBooking(vehicle)} />

        {/* Section 6: Why Choose ZEUS DETAILING */}
        <WhyUs />

        {/* Section 7: Contacts, Clara Tsetkin 53 & Interactive Map */}
        <Contacts onOpenBooking={() => handleOpenBooking()} />

        {/* Section 8: Final Screen Hero Car CTA */}
        <FinalCta onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Floating 1-Tap Booking Bar */}
      <MobileQuickBar onOpenBooking={() => handleOpenBooking()} />

      {/* Booking Dialog Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialServiceId={selectedServiceId}
        initialServiceName={selectedServiceName}
        isInquiryMode={inquiryMode}
      />

      {/* Detailed Service Information Modal */}
      <ServiceModal
        service={detailsService}
        onClose={() => setDetailsService(null)}
        onBook={handleBookFromDetails}
      />
    </div>
  );
}

export default App;
