import React, { useState, useEffect, useRef } from 'react';
import { XTLogo } from './XTLogo';
import { 
  Phone, 
  Mail, 
  Clock, 
  Menu, 
  X, 
  ArrowRight, 
  Sparkles, 
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  MessageCircle,
  Briefcase,
  Star,
  GitPullRequest,
  Cpu,
  Award
} from 'lucide-react';
import { COMPANY_CONTACT } from '../data/websiteData';

interface HeaderProps {
  onOpenInquiry: (defaultSubject?: string) => void;
  onOpenEstimator: () => void;
  onNavigateSeoSmm?: () => void;
  onNavigateHome?: () => void;
  currentView?: 'home' | 'seo-smm';
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenInquiry, 
  onOpenEstimator,
  onNavigateSeoSmm,
  onNavigateHome,
  currentView = 'home'
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [whyUsDropdownOpen, setWhyUsDropdownOpen] = useState(false);
  const [mobileWhyUsExpanded, setMobileWhyUsExpanded] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setWhyUsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const whyUsSublinks = [
    { 
      label: 'Why Us Overview', 
      href: '#why-us', 
      desc: 'Our guarantees, heritage & global reach',
      icon: Award 
    },
    { 
      label: 'Portfolio & Case Studies', 
      href: '#case-studies', 
      desc: 'Enterprise deployments & measurable ROI',
      icon: Briefcase 
    },
    { 
      label: 'Client Reviews & Ratings', 
      href: '#reviews', 
      desc: 'Verified 4.9/5 Clutch & Google ratings',
      icon: Star 
    },
    { 
      label: 'Delivery Process', 
      href: '#process', 
      desc: '5-step agile engineering methodology',
      icon: GitPullRequest 
    },
    { 
      label: 'Tech Stack', 
      href: '#technologies', 
      desc: 'Languages, cloud frameworks & AI stack',
      icon: Cpu 
    },
  ];

  const primaryNavLinks = [
    { label: 'SEO & SMM', href: '#seo-smm', badge: '$20 - $79/mo', isSpecial: true },
    { label: 'Growth Engine', href: '#growth-engine', badge: 'Ads/SEO' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products', badge: '20+ Ready' },
    { label: 'Industries', href: '#sectors' },
    { label: 'Hire Us', href: '#hire-us', badge: 'Talent' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQs', href: '#faq-hub' },
  ];

  return (
    <>
      {/* Top Announcement & Direct Contact Bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-slate-300 text-xs py-2 px-4 sm:px-8 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-medium text-emerald-300">Available for New Projects & Squads</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors">
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-bold hover:underline"
              >
                WhatsApp: {COMPANY_CONTACT.whatsappDisplay}
              </a>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors">
              <Mail className="w-3.5 h-3.5 text-red-500" />
              <a href={`mailto:${COMPANY_CONTACT.email}`} className="hover:text-white">{COMPANY_CONTACT.email}</a>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-red-500" />
              <span>24/7 Global Response Time</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>ISO 9001 Certified Partner</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        id="site-header"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/90 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/70 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 lg:gap-4">
          {/* Brand Logo - Pure Vector XT Mark */}
          <a 
            href="#" 
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="flex items-center group shrink-0" 
            aria-label="XT Home"
          >
            <XTLogo size={36} showText={false} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 flex-nowrap">
            
            {/* 1. SEO & SMM Link */}
            <a
              href="#seo-smm"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 rounded-lg transition-all flex items-center gap-1.5"
            >
              <span>SEO & SMM</span>
              <span className="px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded whitespace-nowrap bg-red-600 text-white">
                $20 - $79
              </span>
            </a>

            {/* 2. Growth Engine */}
            <a
              href="#growth-engine"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50/70 rounded-lg transition-colors"
            >
              Growth Engine
            </a>

            {/* 3. "Why Us" Dropdown (contains Portfolio, Reviews, Process, Tech Stack) */}
            <div 
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setWhyUsDropdownOpen(true)}
              onMouseLeave={() => setWhyUsDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setWhyUsDropdownOpen(!whyUsDropdownOpen)}
                className={`whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium rounded-lg transition-colors flex items-center gap-1 ${
                  whyUsDropdownOpen 
                    ? 'text-red-600 bg-red-50' 
                    : 'text-slate-700 hover:text-red-600 hover:bg-red-50/70'
                }`}
              >
                <span>Why Us</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${whyUsDropdownOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
              </button>

              {/* Dropdown Menu */}
              {whyUsDropdownOpen && (
                <div className="absolute left-0 top-full pt-1.5 w-72 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-2 space-y-1">
                    {whyUsSublinks.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <a
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setWhyUsDropdownOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-red-50/70 transition-colors group"
                        >
                          <div className="p-2 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-red-100 group-hover:text-red-600 transition-colors shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                              {sub.label}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-1">
                              {sub.desc}
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Services */}
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50/70 rounded-lg transition-colors"
            >
              Services
            </a>

            {/* 5. Products */}
            <a
              href="#products"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50/70 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>Products</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-700 border border-red-200 rounded whitespace-nowrap">
                20+ Ready
              </span>
            </a>

            {/* 6. Industries */}
            <a
              href="#sectors"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50/70 rounded-lg transition-colors"
            >
              Industries
            </a>

            {/* 7. Hire Us */}
            <a
              href="#hire-us"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-bold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>Hire Us</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white rounded whitespace-nowrap">
                Talent
              </span>
            </a>

            {/* 8. Pricing */}
            <a
              href="#pricing"
              className="whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50/70 rounded-lg transition-colors"
            >
              Pricing
            </a>

          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              id="header-estimator-btn"
              onClick={onOpenEstimator}
              className="whitespace-nowrap shrink-0 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-red-600 hover:bg-red-50/60 border border-slate-300 hover:border-red-300 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-red-600 shrink-0" />
              <span>Cost Estimator</span>
            </button>

            <button
              id="header-quote-btn"
              onClick={() => onOpenInquiry()}
              className="whitespace-nowrap shrink-0 px-3.5 xl:px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm shadow-red-600/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-red-600 hover:bg-red-50 rounded-lg lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm lg:hidden">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white border-l border-slate-200 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-200">
                <XTLogo size={36} showText={false} />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2 mt-6">
                
                {/* Why Us Accordion in Mobile */}
                <div className="border-b border-slate-100 pb-2">
                  <button
                    onClick={() => setMobileWhyUsExpanded(!mobileWhyUsExpanded)}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-base font-bold text-slate-900 hover:text-red-600"
                  >
                    <span>Why Us</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileWhyUsExpanded ? 'rotate-180 text-red-600' : ''}`} />
                  </button>

                  {mobileWhyUsExpanded && (
                    <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50 rounded-xl my-1">
                      {whyUsSublinks.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-2 text-xs font-medium text-slate-700 hover:text-red-600"
                        >
                          <span>{sub.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Main Links */}
                {primaryNavLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 text-base font-medium text-slate-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className={`px-2 py-0.5 text-xs font-bold uppercase rounded ${
                        link.isSpecial ? 'bg-red-600 text-white' : 'bg-red-50 text-red-600'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimator();
                }}
                className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-red-600" />
                <span>Interactive Cost Estimator</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/30 flex items-center justify-center gap-2"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                <span>WhatsApp: {COMPANY_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
