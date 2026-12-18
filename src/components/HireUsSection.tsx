import React, { useState, useMemo } from 'react';
import { HIRE_ROLES, COMPANY_CONTACT } from '../data/websiteData';
import { HireRole } from '../types';
import { 
  Code2, 
  Smartphone,
  BrainCircuit,
  Server,
  LayoutTemplate,
  ShoppingBag,
  Wrench,
  TrendingUp, 
  Target,
  BarChart3,
  Clapperboard,
  PenTool,
  Megaphone,
  Search, 
  SearchCode,
  Globe,
  MapPin,
  Link2,
  FileSearch,
  Activity,
  Share2, 
  Video,
  Briefcase,
  Users,
  CalendarCheck,
  Palette, 
  MousePointerClick,
  Brush,
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Zap, 
  MessageCircle, 
  ArrowRight,
  Filter,
  Layers,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';

interface HireUsSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

type CategoryFilter = 'All' | 'Developers' | 'Ads & Marketing' | 'SEO' | 'SMM' | 'UI/UX & Creative';

export const HireUsSection: React.FC<HireUsSectionProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [rateMode, setRateMode] = useState<'monthly' | 'hourly'>('monthly');
  const [maxBudget, setMaxBudget] = useState<number>(999);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtered Roles calculation
  const filteredRoles = useMemo(() => {
    return HIRE_ROLES.filter((role) => {
      // Category filter
      if (selectedCategory !== 'All' && role.category !== selectedCategory) {
        return false;
      }
      // Budget filter (applied against monthly rate)
      if (role.monthlyRate > maxBudget) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = role.title.toLowerCase().includes(q);
        const matchesSkills = role.skills.some((s) => s.toLowerCase().includes(q));
        const matchesTools = role.tools.some((t) => t.toLowerCase().includes(q));
        const matchesCategory = role.category.toLowerCase().includes(q);
        return matchesTitle || matchesSkills || matchesTools || matchesCategory;
      }
      return true;
    });
  }, [selectedCategory, maxBudget, searchQuery]);

  const getCategoryIcon = (category: string, iconClass = 'w-4 h-4 text-red-600') => {
    switch (category) {
      case 'Developers':
        return <Code2 className={iconClass} />;
      case 'Ads & Marketing':
        return <TrendingUp className={iconClass} />;
      case 'SEO':
        return <Search className={iconClass} />;
      case 'SMM':
        return <Share2 className={iconClass} />;
      case 'UI/UX & Creative':
        return <Palette className={iconClass} />;
      default:
        return <Layers className={iconClass} />;
    }
  };

  const getRoleIcon = (role: HireRole, iconClass = 'w-5 h-5 text-red-600 group-hover:text-white transition-colors') => {
    switch (role.id) {
      // Developers
      case 'hire-fullstack-dev':
        return <Code2 className={iconClass} />;
      case 'hire-mobile-dev':
        return <Smartphone className={iconClass} />;
      case 'hire-ai-python-dev':
        return <BrainCircuit className={iconClass} />;
      case 'hire-backend-cloud-dev':
        return <Server className={iconClass} />;
      case 'hire-frontend-dev':
        return <LayoutTemplate className={iconClass} />;
      case 'hire-wordpress-shopify-dev':
        return <ShoppingBag className={iconClass} />;
      case 'hire-junior-support-dev':
        return <Wrench className={iconClass} />;

      // Ads & Marketing
      case 'hire-lead-media-buyer':
        return <Target className={iconClass} />;
      case 'hire-omnichannel-ppc-lead':
        return <BarChart3 className={iconClass} />;
      case 'hire-tiktok-creative-buyer':
        return <Clapperboard className={iconClass} />;
      case 'hire-ad-copywriter-strategist':
        return <PenTool className={iconClass} />;
      case 'hire-starter-ads-manager':
        return <Megaphone className={iconClass} />;

      // SEO
      case 'hire-technical-seo-architect':
        return <SearchCode className={iconClass} />;
      case 'hire-enterprise-seo-manager':
        return <Globe className={iconClass} />;
      case 'hire-local-ecommerce-seo':
        return <MapPin className={iconClass} />;
      case 'hire-backlink-outreach-specialist':
        return <Link2 className={iconClass} />;
      case 'hire-onpage-content-optimizer':
        return <FileSearch className={iconClass} />;
      case 'hire-starter-seo-audit':
        return <Activity className={iconClass} />;

      // SMM
      case 'hire-smm-brand-manager':
        return <Share2 className={iconClass} />;
      case 'hire-reels-shorts-viral-creator':
        return <Video className={iconClass} />;
      case 'hire-linkedin-b2b-manager':
        return <Briefcase className={iconClass} />;
      case 'hire-full-squad-smm':
        return <Users className={iconClass} />;
      case 'hire-starter-smm-maintainer':
        return <CalendarCheck className={iconClass} />;

      // UI/UX & Creative
      case 'hire-senior-uiux-designer':
        return <Palette className={iconClass} />;
      case 'hire-cro-landing-page-designer':
        return <MousePointerClick className={iconClass} />;
      case 'hire-graphic-marketing-designer':
        return <Brush className={iconClass} />;

      default:
        return getCategoryIcon(role.category, iconClass);
    }
  };

  const getCategoryCount = (cat: CategoryFilter) => {
    if (cat === 'All') return HIRE_ROLES.length;
    return HIRE_ROLES.filter((r) => r.category === cat).length;
  };

  return (
    <section id="hire-us" className="py-24 bg-white relative border-t border-slate-200">
      
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Clean, Bold, Professional without raw prices in heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>Dedicated Talent & Remote Squads</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight leading-tight">
            HIRE TOP <span className="text-red-600">DEVELOPERS, ADS, SEO & SMM</span> SPECIALISTS
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Scale your engineering capacity, search authority, and social revenue with verified experts. Choose dedicated monthly retainers or flexible hourly rates with zero overhead, daily Slack sync, and strict NDA code ownership.
          </p>
        </div>

        {/* Global Value Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 pt-10 pb-10">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
            <div className="p-2 bg-red-100/70 text-red-600 rounded-lg shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 uppercase">48-Hour Fast Start</div>
              <div className="text-[11px] text-slate-500">Immediate team deployment</div>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
            <div className="p-2 bg-red-100/70 text-red-600 rounded-lg shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 uppercase">100% IP & NDA Protected</div>
              <div className="text-[11px] text-slate-500">Full code & asset ownership</div>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
            <div className="p-2 bg-red-100/70 text-red-600 rounded-lg shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 uppercase">Global Timezone Overlap</div>
              <div className="text-[11px] text-slate-500">US, UK, GCC & EU hours</div>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
            <div className="p-2 bg-red-100/70 text-red-600 rounded-lg shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 uppercase">14-Day Trial Period</div>
              <div className="text-[11px] text-slate-500">Risk-free satisfaction guarantee</div>
            </div>
          </div>
        </div>

        {/* Interactive Filtering & Switcher Bar */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs mb-8 space-y-4">
          
          {/* Top Row: Category Tabs & Pricing Mode Toggle */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Category Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {(['All', 'Developers', 'Ads & Marketing', 'SEO', 'SMM', 'UI/UX & Creative'] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  {cat !== 'All' && getCategoryIcon(cat)}
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    selectedCategory === cat ? 'bg-red-700 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {getCategoryCount(cat)}
                  </span>
                </button>
              ))}
            </div>

            {/* Rate Mode Toggle (Monthly Retainer vs Hourly Rate) */}
            <div className="flex items-center gap-2 self-start lg:self-center shrink-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Rate View:</span>
              <div className="bg-white border border-slate-200 p-1 rounded-xl flex items-center">
                <button
                  onClick={() => setRateMode('monthly')}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                    rateMode === 'monthly'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly Salary ($99-$999)
                </button>
                <button
                  onClick={() => setRateMode('hourly')}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                    rateMode === 'hourly'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hourly Rate ($10-$45/hr)
                </button>
              </div>
            </div>

          </div>

          {/* Bottom Row: Search & Budget Filter Slider */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-slate-200/80">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search role, skill, or tool (e.g. React, SEO, Meta, TikTok, Python)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Budget Range Filter */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <SlidersHorizontal className="w-3.5 h-3.5 text-red-600" />
                <span className="font-semibold">Max Monthly Budget:</span>
                <span className="font-mono font-bold text-red-600 px-2 py-0.5 bg-red-50 border border-red-200 rounded-md">
                  ${maxBudget}/mo
                </span>
              </div>

              <input
                type="range"
                min="99"
                max="999"
                step="20"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-32 sm:w-44 accent-red-600 cursor-pointer"
              />

              {maxBudget < 999 && (
                <button
                  onClick={() => setMaxBudget(999)}
                  className="text-[11px] text-red-600 hover:underline whitespace-nowrap"
                >
                  Reset
                </button>
              )}
            </div>

          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <div>
            Showing <strong className="text-slate-900">{filteredRoles.length}</strong> verified specialists
            {selectedCategory !== 'All' && <span> in <strong>{selectedCategory}</strong></span>}
            {maxBudget < 999 && <span> with budget up to <strong>${maxBudget}/mo</strong></span>}
          </div>
          <div className="text-[11px] text-slate-400 hidden sm:block">
            All staff are dedicated full-time / part-time with direct communication
          </div>
        </div>

        {/* Roles Grid Cards */}
        {filteredRoles.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <Filter className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">No specialists match your criteria</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try adjusting your maximum budget slider or clearing your search keywords.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setMaxBudget(999);
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-bold uppercase text-white bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoles.map((role) => {
              const whatsappHireUrl = `https://wa.me/923425556466?text=Hello%20XT%20Team%2C%20I%20would%20like%20to%20hire%20a%20${encodeURIComponent(
                role.title
              )}%20for%20$${role.monthlyRate}%2Fmo%20or%20$${role.hourlyRate}%2Fhr.`;

              return (
                <div
                  key={role.id}
                  id={role.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between overflow-hidden relative group hover:shadow-xl ${
                    role.popular
                      ? 'border-red-500 ring-1 ring-red-500/20 shadow-md'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* Top Badge (if any) */}
                  {role.badge && (
                    <div className="absolute top-0 right-0 z-10">
                      <div className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl shadow-xs">
                        {role.badge}
                      </div>
                    </div>
                  )}

                  {/* Card Content Top */}
                  <div className="p-6 space-y-4">
                    
                    {/* Role Header: Category Icon Badge, Bold Role Title, Level & Experience */}
                    <div className="space-y-2.5">
                      <div className={`flex items-start gap-3.5 ${role.badge ? 'pr-20' : ''}`}>
                        <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-200/80 group-hover:bg-red-600 group-hover:border-red-600 flex items-center justify-center shrink-0 transition-colors shadow-xs">
                          {getRoleIcon(role, 'w-5 h-5 text-red-600 group-hover:text-white transition-colors')}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            {role.category}
                          </div>
                          <h3 className="text-base font-black text-slate-900 leading-snug group-hover:text-red-600 transition-colors mt-0.5">
                            {role.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-md">
                          {role.level}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-slate-600">{role.experienceYears}</span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          Verified
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-red-600">
                        {role.tagline}
                      </p>
                    </div>

                    {/* Pricing Highlight Box */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          {rateMode === 'monthly' ? 'Monthly Retainer Salary' : 'Flexible Hourly Rate'}
                        </div>
                        <div className="flex items-baseline gap-1 mt-0.5">
                          <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
                            ${rateMode === 'monthly' ? role.monthlyRate : role.hourlyRate}
                          </span>
                          <span className="text-xs font-bold text-slate-500">
                            /{rateMode === 'monthly' ? 'month' : 'hour'}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[11px] font-mono text-slate-500 block">
                          {rateMode === 'monthly'
                            ? `or $${role.hourlyRate}/hr flexible`
                            : `or $${role.monthlyRate}/mo dedicated`}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>{role.availability}</span>
                        </span>
                      </div>
                    </div>

                    {/* Role Description */}
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {role.description}
                    </p>

                    {/* Skills Tags */}
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                        Core Tech & Skills
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {role.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-medium px-2 py-0.5 bg-slate-100 text-slate-800 rounded-md border border-slate-200/60"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="pt-1">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                        Key Responsibilities & Deliverables
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {role.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[11px] leading-tight">
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Card Actions Bottom */}
                  <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2">
                    <button
                      onClick={() => onOpenInquiry(`Hire Inquiry: ${role.title} ($${role.monthlyRate}/mo | $${role.hourlyRate}/hr)`)}
                      className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Hire This Specialist</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={whatsappHireUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-white hover:bg-emerald-50 border border-emerald-300 rounded-xl transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
                      <span>Chat on WhatsApp (+92 342 5556466)</span>
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Custom Squad Assembly Callout */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border border-slate-800 relative overflow-hidden shadow-2xl">
          
          <div className="absolute right-0 top-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-xs font-mono font-bold text-red-400 uppercase">
                Custom Squad Assembly
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                Need a Full Custom Squad (Dev + Ads + SEO + SMM)?
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                Assemble a turnkey remote division tailored to your product roadmap. Save up to 70% compared to Western recruitment while retaining daily direct management, zero employment liability, and flexible monthly scalability.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={() => onOpenInquiry('Custom Dedicated Squad Blueprint (Dev + Ads + SEO + SMM)')}
                className="w-full py-3.5 px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Request Squad Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                <span>Instant WhatsApp Consult</span>
              </a>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default HireUsSection;
