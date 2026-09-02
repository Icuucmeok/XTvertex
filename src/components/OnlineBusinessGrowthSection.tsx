import React, { useState } from 'react';
import { 
  Rocket, 
  TrendingUp, 
  Search, 
  Share2, 
  Smartphone, 
  Globe, 
  Briefcase, 
  Target, 
  Zap, 
  BarChart3, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  Layers,
  Award,
  Users,
  LineChart
} from 'lucide-react';
import { ONLINE_BUSINESS_CONSULTING_STEPS, COMPANY_CONTACT } from '../data/websiteData';

interface OnlineBusinessGrowthProps {
  onOpenInquiry: (defaultSubject?: string) => void;
  onNavigateSeoSmm?: () => void;
}

export const OnlineBusinessGrowthSection: React.FC<OnlineBusinessGrowthProps> = ({ onOpenInquiry, onNavigateSeoSmm }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'software' | 'ads' | 'seo' | 'consulting'>('all');

  const growthCapabilities = [
    {
      id: 'cap-software',
      category: 'software',
      icon: Globe,
      badge: 'ENTERPRISE TECH',
      title: 'Custom Software & Next.js 15 Web Apps',
      desc: 'Architecting proprietary web applications, microservices, and enterprise portals engineered for sub-second speed, 99.99% uptime, and 100% intellectual property ownership.',
      stats: '10x Scalability',
      points: [
        'React 19 & Next.js 15 Server Components',
        'Multi-Tenant SaaS & Role-Based Security',
        'API-First Microservices & Real-Time Sync',
        'Zero-License Fees & Full Source Code Transfer'
      ],
      subject: 'Custom Web & Software Development'
    },
    {
      id: 'cap-mobile',
      category: 'software',
      icon: Smartphone,
      badge: '120 FPS NATIVE',
      title: 'iOS & Android Mobile Applications',
      desc: 'Top-charting mobile applications built with Flutter, React Native, and native Swift/Kotlin. Featuring offline-first database sync, biometrics, in-app payments, and push automations.',
      stats: '4.9★ App Store Rating',
      points: [
        'Unified iOS & Android Cross-Platform Codebase',
        'Biometric Auth, Stripe & Apple Pay / Google Pay',
        'Background Geofencing & Real-Time WebSockets',
        'Guaranteed App Store & Play Store Approval'
      ],
      subject: 'Mobile App Development (iOS & Android)'
    },
    {
      id: 'cap-meta-ads',
      category: 'ads',
      icon: TrendingUp,
      badge: 'HIGH ROAS SCALING',
      title: 'Meta Ads (Facebook & Instagram Marketing)',
      desc: 'Scaling paid acquisition engines with Meta Conversion API (CAPI), Advantage+ algorithmic budget management, and rapid weekly direct-response video creative iterations.',
      stats: '3.8x - 7.2x Average ROAS',
      points: [
        'Server-Side Conversion API (CAPI) Tracking',
        'Advantage+ Shopping & CBO Budget Scaling',
        'Direct-Response Copy & Psychological Hooks',
        'Dynamic Product Ads (DPA) for E-Commerce'
      ],
      subject: 'Meta Ads & Instagram Scaling'
    },
    {
      id: 'cap-tiktok-ads',
      category: 'ads',
      icon: Share2,
      badge: 'VIRAL ACQUISITION',
      title: 'TikTok Ads & Viral UGC Video Marketing',
      desc: 'Capturing high-converting millennial and Gen-Z attention with native creator UGC, Spark Ads, trending sound licensing, and sub-$10 customer acquisition funnels.',
      stats: '45% Lower CAC',
      points: [
        'Native UGC Creator Sourcing & Scriptwriting',
        'TikTok Spark Ads & 3-Second Hook Testing',
        'TikTok Shop Integration & Catalog Sync',
        'Rapid Creative Fatigue Detection & Refresh'
      ],
      subject: 'TikTok Ads & UGC Marketing'
    },
    {
      id: 'cap-seo',
      category: 'seo',
      icon: Search,
      badge: 'PAGE 1 RANKINGS',
      title: 'Technical & Enterprise SEO Dominance',
      desc: 'Pushing your website to Google #1 with 100/100 Core Web Vitals optimization, programmatic topical authority clusters, rich JSON-LD schemas, and DR 50+ editorial backlinks.',
      stats: '+340% Organic Traffic',
      points: [
        '100/100 Google Core Web Vitals Optimization',
        'Topical Authority Keyword Clustering & Pillar Strategy',
        'High-Authority DR 50+ Editorial Contextual Links',
        'Google Maps 3-Pack Local SEO & International Hreflang'
      ],
      subject: 'Technical SEO & Google Rank 1 Strategy'
    },
    {
      id: 'cap-consulting',
      category: 'consulting',
      icon: Briefcase,
      badge: 'FRACTIONAL CTO',
      title: 'Online Business Consulting & Digital Strategy',
      desc: 'Executive technology roadmap advisory, SaaS monetization modeling, conversion rate optimization (CRO), software vendor cost reduction, and operational automation.',
      stats: '2.5x Revenue Multiple',
      points: [
        'Fractional CTO & Executive Tech Architecture',
        'Conversion Rate Optimization (CRO) & Funnel Audits',
        'SaaS Pricing Strategy & Monetization Blueprints',
        'Automated Business Workflows & CRM/ERP Integration'
      ],
      subject: 'Online Business Consulting & Fractional CTO'
    }
  ];

  const filteredCapabilities = activeTab === 'all' 
    ? growthCapabilities 
    : growthCapabilities.filter(c => c.category === activeTab);

  return (
    <section id="growth-engine" className="py-20 lg:py-28 bg-white border-b border-slate-200/80 relative overflow-hidden">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-50/50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-100 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5 text-red-600" />
            <span>Complete Digital Dominance Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
            Architecting <span className="text-red-600 underline decoration-red-200 decoration-wavy">High-Growth</span> Software, Apps, SEO & Digital Advertising
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            We don’t just write code or run ad campaigns — we engineer end-to-end online business ecosystems that turn visitors into recurring revenue, maximize customer lifetime value, and establish unquestioned market leadership.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Capabilities (6)
            </button>
            <button
              onClick={() => setActiveTab('software')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'software'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Software & Apps</span>
            </button>
            <button
              onClick={() => setActiveTab('ads')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'ads'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Meta & TikTok Ads</span>
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'seo'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>SEO Dominance</span>
            </button>
            <button
              onClick={() => setActiveTab('consulting')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'consulting'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Online Business Consulting</span>
            </button>
          </div>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {filteredCapabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                className="bg-slate-50/70 hover:bg-white rounded-2xl border border-slate-200 hover:border-red-300 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-white border border-slate-200 group-hover:border-red-200 group-hover:bg-red-50 text-slate-900 group-hover:text-red-600 transition-colors shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider bg-white border border-slate-200 text-slate-700 rounded-lg shadow-2xs">
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-red-600 transition-colors mb-2.5">
                    {cap.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {cap.desc}
                  </p>

                  <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 mb-5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center justify-between">
                      <span>Core Deliverables</span>
                      <span className="text-red-600 font-extrabold">{cap.stats}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {cap.points.map((pt, i) => (
                        <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenInquiry(cap.subject)}
                    className="flex-1 py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-white bg-slate-900 hover:bg-red-600 rounded-xl transition-all flex items-center justify-center gap-1.5 group-hover:bg-red-600 shadow-sm"
                  >
                    <span>Scale This Channel</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`${COMPANY_CONTACT.whatsappUrl}?text=${encodeURIComponent(`Hi XT, I want to discuss ${cap.subject}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-emerald-50 hover:border-emerald-300 text-slate-600 hover:text-emerald-600 transition-colors"
                    title="Direct WhatsApp Consultation"
                  >
                    <Share2 className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spotlight Banner: LaunchPilot SEO + Social Media Marketing Packages */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-red-600/30 shadow-xl shadow-red-500/5 relative overflow-hidden text-slate-900 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold font-mono uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-red-600" />
              <span>Dedicated Packages Available · SEO & SMM</span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">
              LaunchPilot (SEO + GEO Autopilot) & Social Media Packages
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              LaunchPilot gets you recommended by Google, ChatGPT & Perplexity hands-off (<strong className="text-slate-900">$60/mo yearly or $99/mo</strong>). SMM packages starting at <strong className="text-slate-900">$20/account or $79 for 5 accounts</strong> with 20–22 custom posts & reels per month.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="#seo-smm"
              className="py-3 px-5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 transition-all flex-1 sm:flex-initial"
            >
              <span>Explore SEO & SMM Packages</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 4-Phase Online Business Consulting Framework */}
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 lg:p-12 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Proven 4-Phase Transformation Framework</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-3">
              How We Scale Online Businesses to Multi-Million Dollar Valuations
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every partnership follows our battle-tested 4-phase methodology — eliminating friction in your tech stack, building high-conversion funnels, and scaling ad acquisition with algorithmic precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {ONLINE_BUSINESS_CONSULTING_STEPS.map((step, idx) => (
              <div key={idx} className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-extrabold uppercase px-2.5 py-1 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                      {step.phase}
                    </span>
                    <span className="text-slate-500 text-xs font-bold">Step {idx + 1}/4</span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 rounded-lg p-2 mb-3">
                    {step.metrics}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {step.tags.map((t, ti) => (
                      <span key={ti} className="text-[10px] px-2 py-0.5 rounded bg-slate-900/90 text-slate-300 border border-slate-700">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner CTA */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Ready for a Free 30-Minute Growth & Tech Audit?</h4>
                <p className="text-xs text-slate-400">Our Senior Tech Architects & Media Buying Leads will analyze your business.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => onOpenInquiry('Free 30-Minute Growth & Tech Audit')}
                className="flex-1 sm:flex-none px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Request Free Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-700/60 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
