import React, { useState } from 'react';
import { HERO_STATS } from '../data/websiteData';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  Zap, 
  Code, 
  MessageSquare,
  Globe2
} from 'lucide-react';

interface HeroProps {
  onOpenInquiry: (subject?: string) => void;
  onOpenEstimator: () => void;
  onNotify: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry, onOpenEstimator, onNotify }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Web Development',
    budget: '$500 - $2,500',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      onNotify('Please enter your name and email address.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onNotify(`Thank you, ${formData.name}! Your inquiry has been dispatched to our senior tech leads.`);
    }, 900);
  };

  return (
    <section id="hero" className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-slate-50">
      {/* Background Ambient Glows & Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Typography & Impact */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-semibold text-slate-700">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span className="text-red-600 font-mono font-bold">XT</span>
              <span className="text-slate-300">|</span>
              <span>Software Engineering, SEO, Meta/TikTok Ads & Business Consulting</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-slate-900 uppercase leading-[1.05]">
                YOUR VISION. <br />
                <span className="text-red-600">
                  OUR CODE & ADS.
                </span> <br />
                INFINITE GROWTH.
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              We engineer custom enterprise software, Next.js web applications, iOS/Android mobile apps, dominate Google Page 1 with technical SEO, and scale high-ROAS Meta & TikTok advertising for online businesses worldwide.
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                <span>100% IP & Source Code Rights</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                <span>Top 1% Vetted Talent ($99-$999/mo)</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                <span>High-ROAS Ad Scaling</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#products"
                className="px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>EXPLORE PRODUCTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => onOpenInquiry()}
                className="px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 shadow-xs rounded-xl transition-all flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-red-600" />
                <span>BOOK FREE CONSULTATION</span>
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-4 py-3.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-red-600 flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-red-600" />
                <span>Instant Estimator</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="pt-8 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {HERO_STATS.map((stat, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold text-red-600 uppercase tracking-wide">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-500 hidden sm:block">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: "DROP US A LINE" Interactive Project Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 backdrop-blur-xl">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono font-bold tracking-widest text-red-600 uppercase">
                    Direct Channel
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    DROP US A LINE
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200/80 text-[11px] font-medium text-red-700">
                  <Zap className="w-3 h-3 text-red-600" />
                  <span>Avg Response: 15m</span>
                </div>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Project Inquiry Received!</h4>
                  <p className="text-sm text-slate-600 max-w-xs mx-auto">
                    Our Senior Solutions Architect will review your specifications and reach out via WhatsApp/Email within 15 minutes.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        serviceType: 'Web Development',
                        budget: '$500 - $2,500',
                        message: '',
                      });
                    }}
                    className="mt-4 px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe / Tariq Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 / +92 300 0000000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        Service Needed
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-red-500"
                      >
                        <option value="Web Development">Web Development (Next.js/React)</option>
                        <option value="Mobile App Development">Mobile App (iOS & Android)</option>
                        <option value="Meta Ads & Instagram Scaling">Meta Ads (Facebook & Instagram)</option>
                        <option value="TikTok Ads & UGC Marketing">TikTok Ads & Viral Video Marketing</option>
                        <option value="Technical SEO & Rankings">Technical SEO & Google Page 1</option>
                        <option value="Online Business Consulting">Online Business Consulting & Fractional CTO</option>
                        <option value="Custom ERP & CRM">Custom ERP & CRM Enterprise</option>
                        <option value="Software Products">Buy Ready Software Product</option>
                        <option value="Dedicated Developers">Hire Dedicated Staff ($99-$999/mo)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        Project Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-red-500"
                      >
                        <option value="Under $500">&lt; $500 (Small Task / Module)</option>
                        <option value="$500 - $2,500">$500 - $2,500 (MVP / Website)</option>
                        <option value="$2,500 - $10,000">$2,500 - $10,000 (Complete Platform)</option>
                        <option value="$10,000+">$10,000+ (Enterprise System)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                      Project Overview
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Briefly describe what you're looking to build..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 rounded-lg shadow-md shadow-red-600/25 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Inquiry...</span>
                      </span>
                    ) : (
                      <>
                        <span>SEND INQUIRY NOW</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-3 pt-2 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Strict NDA Confidentiality</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Globe2 className="w-3.5 h-3.5 text-red-600" />
                      <span>Direct Tech Lead Contact</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
