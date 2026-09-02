import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TickerBanner } from './components/TickerBanner';
import { StatsCounter } from './components/StatsCounter';
import { ServicesSection } from './components/ServicesSection';
import { OnlineBusinessGrowthSection } from './components/OnlineBusinessGrowthSection';
import { SeoSmmSection } from './components/SeoSmmSection';
import { ProductsCatalog } from './components/ProductsCatalog';
import { SectorsSection } from './components/SectorsSection';
import { HireUsSection } from './components/HireUsSection';
import { TechStackSection } from './components/TechStackSection';
import { DeliveryProcessSection } from './components/DeliveryProcessSection';
import { WhyUsSection } from './components/WhyUsSection';
import { AboutSection } from './components/AboutSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { InteractiveEstimatorModal } from './components/InteractiveEstimatorModal';
import { QuickInquiryModal } from './components/QuickInquiryModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CheckCircle2, X } from 'lucide-react';

export default function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string>('');
  const [estimatorModalOpen, setEstimatorModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const handleOpenInquiry = (subject?: string) => {
    setInquirySubject(subject || '');
    setInquiryModalOpen(true);
  };

  const handleEstimateSubmit = (details: string) => {
    showNotification('Estimate received! A Senior Tech Lead is preparing your blueprint.');
  };

  const handleInquirySubmit = (details: string) => {
    showNotification('Inquiry transmitted! Our team will contact you within 15 minutes.');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col relative selection:bg-red-600 selection:text-white">
      
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 max-w-md bg-white border border-red-200 text-slate-900 p-4 rounded-xl shadow-xl flex items-start gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm font-medium leading-snug flex-1 text-slate-800">
            {toastMessage}
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <Header
        onOpenInquiry={handleOpenInquiry}
        onOpenEstimator={() => setEstimatorModalOpen(true)}
      />

      {/* Single-Page Scrolling Main Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenInquiry={handleOpenInquiry}
          onOpenEstimator={() => setEstimatorModalOpen(true)}
          onNotify={showNotification}
        />

        {/* 2. Red Marquee Ticker */}
        <TickerBanner />

        {/* 3. Verified Stats Metric Bar */}
        <StatsCounter />

        {/* 4. "SEO, GEO & SOCIAL MEDIA AUTOPILOT" ($20/mo - $79/mo SMM & $60-$99/mo LaunchPilot SEO) */}
        <SeoSmmSection onOpenInquiry={handleOpenInquiry} />

        {/* 5. "EVERYTHING YOUR BUSINESS NEEDS TO THRIVE" Services Matrix */}
        <ServicesSection onOpenInquiry={handleOpenInquiry} />

        {/* 6. "COMPLETE DIGITAL DOMINANCE ENGINE" (Software, Mobile, Meta & TikTok Ads, SEO & Consulting) */}
        <OnlineBusinessGrowthSection onOpenInquiry={handleOpenInquiry} />

        {/* 7. "INDUSTRY-READY SOFTWARE PRODUCTS" (20+ Turnkey Platforms & Live Demo Sandbox) */}
        <ProductsCatalog
          onOpenInquiry={handleOpenInquiry}
          onOpenEstimator={() => setEstimatorModalOpen(true)}
        />

        {/* 8. "DEEP EXPERTISE ACROSS 12+ SECTORS" (Industries) */}
        <SectorsSection />

        {/* 9. "HIRE TOP DEVELOPERS, ADS, SEO & SMM SPECIALISTS" */}
        <HireUsSection onOpenInquiry={handleOpenInquiry} />

        {/* 10. "TECHNOLOGIES WE MASTER" */}
        <TechStackSection />

        {/* 11. "OUR PROVEN DELIVERY PROCESS" (5 Steps) */}
        <DeliveryProcessSection />

        {/* 12. "WHY BUSINESSES ACROSS 22 COUNTRIES TRUST US" */}
        <WhyUsSection onOpenInquiry={() => handleOpenInquiry('Global Partnership Inquiry')} />

        {/* 13. "PAKISTAN'S MOST TRUSTED SOFTWARE ENGINEERING PARTNER" (About & Heritage) */}
        <AboutSection onOpenInquiry={() => handleOpenInquiry('Executive Consultation')} />

        {/* 14. "WORK WE'RE PROUD OF" (6 Portfolio Case Studies) */}
        <CaseStudiesSection onOpenInquiry={handleOpenInquiry} />

        {/* 15. "REAL RESULTS FROM REAL CLIENTS" (Verified Testimonials) */}
        <TestimonialsSection />

        {/* 16. "FLEXIBLE MODELS THAT FIT YOUR BUSINESS" (Pricing Plans & Milestones) */}
        <PricingSection
          onOpenInquiry={handleOpenInquiry}
          onOpenEstimator={() => setEstimatorModalOpen(true)}
        />

        {/* 17. "FREQUENTLY ASKED QUESTIONS & KNOWLEDGE BASE" (SEO & Technical FAQ Hub) */}
        <FaqSection onOpenInquiry={handleOpenInquiry} />
      </main>

      {/* Footer */}
      <Footer
        onOpenInquiry={handleOpenInquiry}
        onNotify={showNotification}
      />

      {/* Interactive Project Cost Estimator Modal */}
      {estimatorModalOpen && (
        <InteractiveEstimatorModal
          onClose={() => setEstimatorModalOpen(false)}
          onSubmitEstimate={handleEstimateSubmit}
        />
      )}

      {/* Quick Inquiry / Quote Modal */}
      {inquiryModalOpen && (
        <QuickInquiryModal
          initialSubject={inquirySubject}
          onClose={() => setInquiryModalOpen(false)}
          onSubmit={handleInquirySubmit}
        />
      )}

      {/* Floating Direct WhatsApp Action Button */}
      <WhatsAppButton />

    </div>
  );
}

