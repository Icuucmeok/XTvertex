import React from 'react';
import { TESTIMONIALS_LIST } from '../data/websiteData';
import { Star, CheckCircle, Quote, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-slate-100/70 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Client Endorsements
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            REAL RESULTS FROM <br />
            <span className="text-red-600">REAL CLIENTS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Read unedited feedback from CTOs, healthcare founders, and enterprise retail executives who rely on XT software architectures daily.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS_LIST.map((item) => (
            <div
              key={item.id}
              className="p-7 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group shadow-xs"
            >
              <div>
                {/* Rating and Flag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm flex items-center gap-1 font-mono text-slate-500">
                    <span>{item.flag}</span>
                    <span className="text-xs font-semibold">{item.country}</span>
                  </span>
                </div>

                {/* Testimonial Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{item.content}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{item.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </h4>
                    <p className="text-xs text-slate-500">
                      {item.role}, <span className="text-slate-800 font-medium">{item.company}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <span className="text-[10px] font-mono font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200/80">
                    {item.projectDelivered}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
