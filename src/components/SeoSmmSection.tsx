import React, { useState } from 'react';
import { 
  Search, 
  Share2, 
  CheckCircle2, 
  ArrowRight, 
  Bot, 
  FileText, 
  Zap, 
  Globe, 
  Video, 
  Check, 
  Sliders, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageCircle,
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';
import { SEO_PACKAGES, SMM_PACKAGES, SUPPORTED_SOCIAL_PLATFORMS, SEO_SMM_FAQS } from '../data/seoData';
import { COMPANY_CONTACT } from '../data/websiteData';

interface SeoSmmSectionProps {
  onOpenInquiry: (defaultSubject?: string) => void;
}

export const SeoSmmSection: React.FC<SeoSmmSectionProps> = ({ onOpenInquiry }) => {
  // Billing cycle toggle: 'yearly' | 'monthly'
  const [billingCycle, setBillingCycle] = useState<'yearly' | 'monthly'>('yearly');
  
  // Tab filter: 'all' | 'seo' | 'smm' | 'calculator'
  const [activeTab, setActiveTab] = useState<'all' | 'seo' | 'smm' | 'calculator'>('all');

  // Interactive SMM Customizer state
  const [customAccountsCount, setCustomAccountsCount] = useState<number>(5);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    'instagram', 'tiktok', 'facebook', 'linkedin', 'twitter'
  ]);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Compute custom SMM price
  const calculateSmmPrice = (count: number) => {
    if (count <= 0) return 0;
    if (count === 1) return 20;
    if (count === 5) return 79;
    if (count === 10) return 149;
    if (count < 5) return count * 18; // slight bundle discount
    if (count < 10) return 79 + (count - 5) * 15;
    return 149 + (count - 10) * 13;
  };

  const currentCustomPrice = calculateSmmPrice(customAccountsCount);
  const standardSingleRate = customAccountsCount * 20;
  const currentSavings = standardSingleRate - currentCustomPrice;

  const togglePlatform = (id: string) => {
    if (selectedPlatforms.includes(id)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, id]);
    }
  };

  return (
    <section id="seo-smm" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            <Zap className="w-3.5 h-3.5 text-red-600" />
            <span>Autonomous Organic Traffic & Social Reach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            SEO, GEO & SOCIAL MEDIA <br />
            <span className="text-red-600">GROWTH ON AUTOPILOT</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Hands-off organic growth engineered for modern businesses. From our flagship <strong className="text-slate-900">LaunchPilot SEO + GEO Autopilot</strong> ranking you on Google & AI Answers (ChatGPT, Perplexity), to <strong className="text-slate-900">Full-Service SMM ($20/account or $79/5 accounts)</strong> with 20–22 custom posts & viral reels monthly.
          </p>

          {/* Quick Tab Filter Navigation */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 shadow-xs'
              }`}
            >
              All Packages
            </button>
            <button
              onClick={() => setActiveTab('seo')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'seo'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 shadow-xs'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>LaunchPilot SEO ($60 - $99/mo)</span>
            </button>
            <button
              onClick={() => setActiveTab('smm')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'smm'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 shadow-xs'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Social Media Packages ($20 / $79)</span>
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'calculator'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 shadow-xs'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>SMM Accounts Calculator</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 1. SEO + GEO AUTOPILOT SECTION (LAUNCHPILOT FLAGSHIP) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'seo') && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                  <Bot className="w-4 h-4 text-red-600" />
                  <span>Google Rankings + Generative Engine Optimization (GEO)</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                  LaunchPilot SEO Packages
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
                  Finds the content gaps, writes high-authority articles, refreshes your <code className="text-red-700 bg-red-50 px-1.5 py-0.5 rounded font-mono text-xs border border-red-200">llms.txt</code> & schema, and gets your brand cited by AI and ranked on Google — 100% hands-off.
                </p>
              </div>

              {/* Billing Cycle Switcher */}
              <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-xs self-start md:self-auto">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    billingCycle === 'yearly'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>Yearly Billing</span>
                  <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-1.5 py-0.5 rounded-full uppercase">
                    Save 40%
                  </span>
                </button>
              </div>
            </div>

            {/* LaunchPilot Flagship Spotlight Card + Companion Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {SEO_PACKAGES.map((pkg) => {
                const activePrice = billingCycle === 'yearly' ? pkg.yearlyMonthlyPrice : pkg.monthlyPrice;
                const isLaunchPilot = pkg.id === 'seo-launchpilot';

                return (
                  <div
                    key={pkg.id}
                    className={`relative rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                      isLaunchPilot
                        ? 'bg-white border-2 border-red-600 shadow-xl shadow-red-600/10 lg:-translate-y-2'
                        : 'bg-white border border-slate-200 hover:border-red-300 shadow-xs hover:shadow-md'
                    }`}
                  >
                    {/* Badge */}
                    {pkg.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className={`px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${
                          isLaunchPilot 
                            ? 'bg-red-600 text-white shadow-red-600/30' 
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                          {pkg.badge}
                        </span>
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-6">
                      {/* Title & Tagline */}
                      <div className="space-y-2 pt-2">
                        <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                          {pkg.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed min-h-[44px]">
                          {pkg.tagline}
                        </p>
                      </div>

                      {/* Pricing Block */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl sm:text-4xl font-black text-slate-900">${activePrice}</span>
                          <span className="text-xs text-slate-500 font-medium">/ month</span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {billingCycle === 'yearly' ? (
                            <span className="text-emerald-700 font-medium font-mono">
                              Billed yearly (${activePrice * 12}/yr) · or ${pkg.monthlyPrice}/monthly
                            </span>
                          ) : (
                            <span className="text-slate-500 font-mono">
                              Billed monthly · or switch to yearly to get it for ${pkg.yearlyMonthlyPrice}/mo
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Core Capacity Specs */}
                      <div className="grid grid-cols-1 gap-2 text-xs font-mono">
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-slate-700">
                          <Globe className="w-3.5 h-3.5 text-red-600 shrink-0" />
                          <span>Target: <strong className="text-slate-900">{pkg.sitesCount}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-slate-700">
                          <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span><strong className="text-slate-900">{pkg.articlesCount}</strong></span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-slate-700">
                          <Bot className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span><strong className="text-slate-900">{pkg.aiVisibilityPrompts}</strong></span>
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="space-y-2.5 pt-2">
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                          Everything Included:
                        </div>
                        <ul className="space-y-2 text-xs sm:text-[13px] text-slate-600">
                          {pkg.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isLaunchPilot ? 'text-red-600' : 'text-emerald-600'
                              }`} />
                              <span className="leading-snug text-slate-700">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="p-6 sm:p-7 pt-0">
                      <button
                        onClick={() => onOpenInquiry(`Inquiry: ${pkg.name} (${billingCycle === 'yearly' ? '$' + pkg.yearlyMonthlyPrice + '/mo yearly' : '$' + pkg.monthlyPrice + '/mo monthly'})`)}
                        className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                          isLaunchPilot
                            ? 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/30'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <span>Activate {pkg.name.split(' ')[0]}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* How LaunchPilot Works (GEO + AI Answers Visual) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    <span>How Generative Engine Optimization (GEO) Works</span>
                  </div>
                  <h4 className="text-lg sm:text-2xl font-black text-slate-900">
                    Why Traditional SEO Alone Is No Longer Enough
                  </h4>
                </div>
                <div className="text-xs text-slate-600 max-w-md">
                  Search behavior has shifted to ChatGPT, Perplexity, Claude, and Google AI Overviews. LaunchPilot equips your site with semantic structures designed for AI ingestion.
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-mono font-bold">01</div>
                  <div className="font-bold text-slate-900">Dynamic `llms.txt` + Deep Schema</div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    We generate and update machine-readable files (<code className="text-red-700 bg-red-50 px-1 py-0.5 rounded border border-red-200">/llms.txt</code>) so LLM web crawlers instantly parse your exact pricing, services, and core value props without hallucination.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-mono font-bold">02</div>
                  <div className="font-bold text-slate-900">30 Topical Pillar & Cluster Articles</div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Auto-published to your CMS every month with semantic headers, natural language search queries, and programmatic internal links that build authoritative topical monopolies.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-mono font-bold">03</div>
                  <div className="font-bold text-slate-900">25 Weekly AI Citation Audits</div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    We prompt Perplexity, ChatGPT, and Google AI Overviews weekly with buyer intent queries, verifying that your brand is actively recommended as the top industry solution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. SOCIAL MEDIA MARKETING (SMM) SECTION ($20 / $79 PACKAGES) */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'smm') && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                  <Share2 className="w-4 h-4 text-red-600" />
                  <span>Social Media Marketing & Management</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Social Media Packages ($20 / $79)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
                  Full-stack social content production: <strong className="text-slate-900">Graphic Designing, Video & Short-Form Reels Editing, Caption Copywriting, Hashtags & Auto-Publishing</strong>. 20–22 posts & reels per month per account.
                </p>
              </div>

              <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 font-mono flex items-center gap-2 shadow-xs">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>All Account Types Handled (FB, IG, TikTok, X, etc.)</span>
              </div>
            </div>

            {/* SMM Packages Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {SMM_PACKAGES.map((pkg) => {
                const isBundle = pkg.id === 'smm-5-accounts-bundle';

                return (
                  <div
                    key={pkg.id}
                    className={`relative rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                      isBundle
                        ? 'bg-white border-2 border-red-600 shadow-xl shadow-red-600/10 lg:-translate-y-2'
                        : 'bg-white border border-slate-200 hover:border-red-300 shadow-xs hover:shadow-md'
                    }`}
                  >
                    {/* Badge */}
                    {pkg.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className={`px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${
                          isBundle 
                            ? 'bg-red-600 text-white shadow-red-600/30' 
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                          {pkg.badge}
                        </span>
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-6">
                      {/* Title & Tagline */}
                      <div className="space-y-2 pt-2">
                        <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                          {pkg.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed min-h-[44px]">
                          {pkg.tagline}
                        </p>
                      </div>

                      {/* Pricing Block */}
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                        <div className="flex items-baseline justify-between">
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl sm:text-4xl font-black text-slate-900">${pkg.monthlyPrice}</span>
                            <span className="text-xs text-slate-500 font-medium">/ month</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-red-700 bg-red-100 px-2 py-1 rounded border border-red-200">
                            {pkg.accountsCount} {pkg.accountsCount === 1 ? 'Account' : 'Accounts'}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          {pkg.accountsCount === 1 ? (
                            'Flat $20/month per account · Cancel anytime'
                          ) : (
                            <span>
                              Only <strong className="text-emerald-700">${(pkg.monthlyPrice / pkg.accountsCount).toFixed(2)}/account</strong> · Saves $21/mo vs individual rates
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Deliverables Spec Bar */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 text-xs font-mono">
                        <div className="text-slate-500">Total Monthly Deliverables:</div>
                        <div className="text-slate-900 font-bold flex items-center gap-1.5">
                          <Video className="w-3.5 h-3.5 text-red-600" />
                          <span>{pkg.postsPerMonth}</span>
                        </div>
                      </div>

                      {/* Features List */}
                      <div className="space-y-2.5 pt-2">
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                          Included In Every Package:
                        </div>
                        <ul className="space-y-2 text-xs sm:text-[13px] text-slate-600">
                          {pkg.features.map((feat, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isBundle ? 'text-red-600' : 'text-emerald-600'
                              }`} />
                              <span className="leading-snug text-slate-700">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="p-6 sm:p-7 pt-0">
                      <button
                        onClick={() => onOpenInquiry(`Inquiry: SMM Package - ${pkg.name} ($${pkg.monthlyPrice}/mo for ${pkg.accountsCount} accounts)`)}
                        className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                          isBundle
                            ? 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/30'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <span>Select {pkg.name.split(' ')[0]} {pkg.accountsCount} Accounts</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Platforms Supported Showcase ("All types of account we can handle!") */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-1 text-center max-w-2xl mx-auto">
                <div className="text-xs font-mono text-red-600 font-bold uppercase tracking-wider">
                  Universal Network Compatibility
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                  All Types of Social Accounts We Handle
                </h4>
                <p className="text-xs sm:text-sm text-slate-600">
                  Instagram, Facebook, TikTok, Twitter (X), LinkedIn, YouTube, Pinterest — you name it, our dedicated creative squad formats and posts native content tailored to each algorithm.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 pt-2">
                {SUPPORTED_SOCIAL_PLATFORMS.map((platform) => (
                  <div
                    key={platform.id}
                    className="bg-slate-50 border border-slate-200 hover:border-red-400 rounded-xl p-3.5 flex flex-col items-center text-center space-y-2 transition-all hover:shadow-xs"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm shadow-xs ${platform.iconBg}`}>
                      {platform.name.charAt(0)}
                    </div>
                    <div className="font-bold text-slate-900 text-xs">{platform.name}</div>
                    <div className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                      {platform.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. INTERACTIVE SMM ACCOUNTS & PLATFORM CUSTOMIZER */}
        {/* ========================================================================= */}
        {(activeTab === 'all' || activeTab === 'calculator') && (
          <div className="bg-white border-2 border-red-500/30 rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl shadow-red-500/5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5 text-red-600" />
                  <span>Interactive Pricing Customizer</span>
                </div>
                <h3 className="text-xl sm:text-3xl font-black text-slate-900">
                  Build Your Custom Social Media Squad
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                  Select your exact number of social media channels and platforms to calculate your volume bundle discount instantly.
                </p>
              </div>

              {/* Instant Price Badge */}
              <div className="bg-slate-50 border border-red-200 px-5 py-3 rounded-2xl text-right shrink-0">
                <div className="text-xs text-slate-500 font-mono">Calculated Investment:</div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 flex items-baseline justify-end gap-1">
                  <span className="text-red-600">${currentCustomPrice}</span>
                  <span className="text-xs text-slate-500 font-medium">/ month</span>
                </div>
                {currentSavings > 0 && (
                  <div className="text-[11px] text-emerald-700 font-mono font-semibold">
                    ✓ You save ${currentSavings}/mo with bundle pricing!
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Left Column: Sliders & Accounts Selector */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <label className="font-bold text-slate-900">How many social accounts do you want us to manage?</label>
                    <span className="text-red-700 font-mono font-black text-lg bg-red-50 px-3 py-0.5 rounded-lg border border-red-200">
                      {customAccountsCount} {customAccountsCount === 1 ? 'Account' : 'Accounts'}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    value={customAccountsCount}
                    onChange={(e) => setCustomAccountsCount(parseInt(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />

                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>1 Account ($20)</span>
                    <span className="text-red-600 font-bold">5 Accounts ($79)</span>
                    <span>10 Accounts ($149)</span>
                    <span>15 Accounts</span>
                  </div>
                </div>

                {/* Platform Checkbox Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Select Your Platforms ({selectedPlatforms.length} Selected):
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SUPPORTED_SOCIAL_PLATFORMS.map((platform) => {
                      const isSelected = selectedPlatforms.includes(platform.id);
                      return (
                        <button
                          key={platform.id}
                          type="button"
                          onClick={() => togglePlatform(platform.id)}
                          className={`p-3 rounded-xl text-left border flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-red-50 border-red-300 text-slate-900 font-bold shadow-xs'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xs font-semibold">{platform.name}</span>
                          <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                            isSelected ? 'bg-red-600 text-white' : 'border border-slate-300 bg-white'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Custom Plan Summary Breakdown */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">
                  Your Monthly Content Production Package:
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-200">
                    <span className="text-slate-600">Total Managed Accounts:</span>
                    <span className="font-bold text-slate-900">{customAccountsCount} Social Channels</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-200">
                    <span className="text-slate-600">Total Monthly Posts & Reels:</span>
                    <span className="font-bold text-red-600 font-mono">{customAccountsCount * 20} – {customAccountsCount * 22} Assets / Month</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-200">
                    <span className="text-slate-600">Graphic Design & Video Editing:</span>
                    <span className="font-bold text-emerald-700">100% Included</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-200">
                    <span className="text-slate-600">Hashtag Research & Captions:</span>
                    <span className="font-bold text-emerald-700">100% Included</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-slate-200">
                    <span className="text-slate-600">Automated Calendar Scheduling:</span>
                    <span className="font-bold text-emerald-700">100% Included</span>
                  </div>
                </div>

                <button
                  onClick={() => onOpenInquiry(`Custom SMM Order: ${customAccountsCount} Accounts for $${currentCustomPrice}/mo (Platforms: ${selectedPlatforms.join(', ')})`)}
                  className="w-full py-4 px-6 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Activate This Custom Plan (${currentCustomPrice}/mo)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. SEO & SMM FREQUENTLY ASKED QUESTIONS (FAQ) */}
        {/* ========================================================================= */}
        <div className="space-y-6 border-t border-slate-200 pt-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-red-600" />
              <span>Everything You Need to Know</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              SEO & Social Media Marketing FAQ
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Clear answers on turnaround time, CMS integrations, auto-publishing, and revision workflows.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {SEO_SMM_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <div className="p-1 rounded bg-slate-100 text-slate-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4 text-red-600" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 5. BOTTOM DIRECT ACTION BANNER */}
        {/* ========================================================================= */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-8 sm:p-12 text-center space-y-6 text-white shadow-xl shadow-red-600/20">
          <div className="max-w-3xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Ready to Accelerate Your Organic Traffic & Social Reach?
            </h3>
            <p className="text-red-100 text-sm sm:text-base leading-relaxed">
              Activate LaunchPilot SEO ($60/mo yearly or $99/mo) or our 5 Social Accounts Bundle ($79/mo) today. Our growth engineers set up your dashboard within 24 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenInquiry('Growth Package Consultation (SEO & SMM)')}
              className="py-3.5 px-7 rounded-xl bg-white text-red-600 hover:bg-slate-100 font-bold text-sm shadow-lg flex items-center gap-2 transition-all"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-6 rounded-xl bg-red-950/40 text-white border border-white/30 hover:bg-red-950/60 font-bold text-sm flex items-center gap-2 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-white" />
              <span>Chat on WhatsApp ({COMPANY_CONTACT.whatsappDisplay})</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
