import React, { useState, useMemo } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { SEO_FAQS, COMPANY_CONTACT } from '../data/websiteData';
import { FaqItem } from '../types';

interface FaqSectionProps {
  onOpenInquiry: (defaultSubject?: string) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(SEO_FAQS[0]?.id || null);

  const categories = ['All', 'Software & Apps', 'SEO & Rankings', 'Meta & TikTok Ads', 'Business Consulting', 'Hiring & Pricing'];

  const filteredFaqs = useMemo(() => {
    return SEO_FAQS.filter((faq) => {
      const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesSearch = 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  return (
    <section id="faq-hub" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-red-600" />
            <span>Frequently Asked Questions & Knowledge Base</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
            Everything You Need to Know Before <span className="text-red-600 underline decoration-red-200 decoration-wavy">Hiring Us</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Transparent answers on our custom software engineering standards, high-ROAS Meta & TikTok ad strategies, Page 1 SEO rankings, pricing models, and IP transfer guarantees.
          </p>

          {/* Search & Category Filter */}
          <div className="mt-8 space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics (e.g., 'Meta Ads', 'Flutter', 'SEO', 'IP Rights', 'Rates')..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 rounded-2xl text-sm font-medium text-slate-900 placeholder:text-slate-400 shadow-sm outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2 py-1 rounded-md"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all ${
                    selectedCategory === cat
                      ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="max-w-4xl mx-auto space-y-4 mb-16">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
              <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-slate-800 mb-1">No matching questions found</h4>
              <p className="text-xs text-slate-500 mb-4">Try another keyword or ask our team directly on WhatsApp.</p>
              <button
                onClick={() => onOpenInquiry('Custom Question Inquiry')}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl"
              >
                Ask a Senior Architect
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded 
                      ? 'border-red-300 shadow-md ring-1 ring-red-100' 
                      : 'border-slate-200/90 hover:border-slate-300 shadow-xs'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 group"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded bg-slate-100 text-slate-600 border border-slate-200">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className={`text-base sm:text-lg font-bold transition-colors ${
                        isExpanded ? 'text-red-600' : 'text-slate-900 group-hover:text-red-600'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>

                    <div className={`p-2 rounded-xl transition-all duration-200 shrink-0 mt-1 ${
                      isExpanded ? 'bg-red-50 text-red-600 rotate-180' : 'bg-slate-100 text-slate-500 group-hover:bg-red-50 group-hover:text-red-600'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      <p className="mb-4">{faq.answer}</p>
                      
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/60">
                        <div className="flex flex-wrap gap-1.5">
                          {faq.tags.map((tag, idx) => (
                            <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded text-slate-600">
                              <Tag className="w-2.5 h-2.5 text-red-500" />
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>

                        <button
                          onClick={() => onOpenInquiry(`Follow-up on: ${faq.question}`)}
                          className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors"
                        >
                          <span>Ask about this</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Have More Questions Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-4xl mx-auto shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-extrabold text-slate-900">Have a custom tech stack or campaign question?</h4>
            <p className="text-xs sm:text-sm text-slate-600">Speak directly with our Chief Solutions Architect or Senior Media Lead today.</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenInquiry('Custom Technical Inquiry')}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm shadow-red-600/20 flex items-center gap-1.5"
            >
              <span>Ask a Lead Engineer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-600 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
