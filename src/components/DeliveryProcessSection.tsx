import React from 'react';
import { DELIVERY_PROCESS } from '../data/websiteData';
import { CheckCircle2, ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const DeliveryProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Sprint-Driven Methodology
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            OUR PROVEN <br />
            <span className="text-red-600">DELIVERY PROCESS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Predictable delivery cycles with zero guesswork. We operate on structured 2-week agile sprints with continuous staging demos and transparent communication.
          </p>
        </div>

        {/* 5-Step Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-3">
          {DELIVERY_PROCESS.map((item, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-red-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group shadow-xs"
            >
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-black font-mono text-slate-300 group-hover:text-red-600 transition-colors">
                  {item.step}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-red-700 bg-red-50 border border-red-200/80 rounded">
                  {item.timeline}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wide group-hover:text-red-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Key Outputs */}
              <div className="mt-6 pt-4 border-t border-slate-100 space-y-1.5">
                <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">
                  Deliverables:
                </div>
                {item.keyOutputs.map((out, outIdx) => (
                  <div key={outIdx} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                    <CheckCircle2 className="w-3 h-3 text-red-600 shrink-0" />
                    <span className="line-clamp-1">{out}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-around text-center sm:text-left gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
            <div>
              <div className="text-sm font-bold text-slate-900">On-Time Delivery Guarantee</div>
              <div className="text-xs text-slate-500">Milestone commitments backed by contractual SLAs</div>
            </div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-slate-200" />
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-red-600 shrink-0" />
            <div>
              <div className="text-sm font-bold text-slate-900">Bi-Weekly Live Staging Demos</div>
              <div className="text-xs text-slate-500">Track progress directly on staging environments</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DeliveryProcessSection;
