import React from 'react';
import { WHY_US_CARDS } from '../data/websiteData';
import { ShieldCheck, Zap, Code, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface WhyUsSectionProps {
  onOpenInquiry: () => void;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="why-us" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Value Prop */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
              Global Trust & Execution
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight leading-tight">
              WHY BUSINESSES ACROSS 22 COUNTRIES <br />
              <span className="text-red-600">TRUST US</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We bridge the gap between business vision and elite software execution. Whether you need a mission-critical platform or an industry-ready turnkey software suite, our engineering standards guarantee unmatched reliability.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Zero Outsourcing: 100% In-House Senior Engineers</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Transparent Jira/Slack Real-Time Collaboration</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                <span>Strict IP Ownership & Comprehensive NDAs</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onOpenInquiry}
                className="px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/25 transition-all flex items-center gap-2"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: 4 Stat Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_US_CARDS.map((card, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-red-300 hover:shadow-md transition-all duration-300 group flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black font-mono text-red-600 group-hover:scale-110 transition-transform origin-left">
                      {card.stat}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                      {card.statLabel}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide group-hover:text-red-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyUsSection;
