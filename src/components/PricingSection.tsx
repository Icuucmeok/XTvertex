import React, { useState } from 'react';
import { PRICING_TIERS } from '../data/websiteData';
import { Check, ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

interface PricingSectionProps {
  onOpenInquiry: (planName?: string) => void;
  onOpenEstimator: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onOpenInquiry,
  onOpenEstimator,
}) => {
  const [modelType, setModelType] = useState<'project' | 'dedicated'>('project');

  return (
    <section id="pricing" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Transparent Investment
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            FLEXIBLE MODELS THAT <br />
            <span className="text-red-600">FIT YOUR BUSINESS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Choose between fixed-price milestone delivery or dedicated monthly engineering squads. Zero hidden fees, clear milestones, and complete IP handoff.
          </p>

          {/* Model Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 mt-6 shadow-xs">
            <button
              onClick={() => setModelType('project')}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                modelType === 'project'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Fixed-Price Milestone Model
            </button>
            <button
              onClick={() => setModelType('dedicated')}
              className={`px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                modelType === 'dedicated'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dedicated Monthly Squads
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                tier.popular
                  ? 'bg-white border-2 border-red-600 shadow-xl shadow-red-600/10 lg:-translate-y-2'
                  : 'bg-white border border-slate-200 hover:border-red-300 shadow-xs hover:shadow-md'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold tracking-widest uppercase shadow-md shadow-red-600/30">
                  MOST POPULAR
                </div>
              )}

              <div>
                <div className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest">
                  {tier.name}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {tier.tagline}
                </h3>
                <p className="text-xs text-slate-600 mt-2">
                  {tier.recommendedFor}
                </p>

                <div className="mt-6 mb-6 pb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-slate-900 font-mono">
                      {tier.price}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {tier.id === 'websites-apps' ? '/ milestone' : tier.id === 'mobile-web-mvp' ? '/ sprint' : '/ tailored build'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1 font-mono">
                    {tier.priceNote}
                  </div>
                  <div className="mt-3 inline-block px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-[11px] font-mono text-emerald-700 font-semibold">
                    ⚡ {tier.deliveryTime}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    What's Included:
                  </div>
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <Check className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-100 space-y-3">
                <button
                  onClick={() => onOpenInquiry(`Pricing Tier: ${tier.name} (${tier.price})`)}
                  className={`w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/25'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-300'
                  }`}
                >
                  <span>Select {tier.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center text-[11px] text-slate-500">
                  Custom scope adjustment available on request
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Calculator Hook */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-600">
            Have a custom enterprise scope with specialized API or AI model requirements?
          </p>
          <button
            onClick={onOpenEstimator}
            className="mt-3 inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-700 hover:text-white bg-red-50 hover:bg-red-600 border border-red-200 rounded-xl transition-all shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch Interactive Cost & Timeline Calculator</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
