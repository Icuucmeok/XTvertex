import React from 'react';
import { KEY_METRICS } from '../data/websiteData';
import { Award, Users, CheckCircle2, TrendingUp } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const icons = [
    <CheckCircle2 className="w-5 h-5 text-indigo-600" />,
    <TrendingUp className="w-5 h-5 text-indigo-600" />,
    <Users className="w-5 h-5 text-indigo-600" />,
    <Award className="w-5 h-5 text-indigo-600" />
  ];

  return (
    <section className="relative py-8 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {KEY_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="relative p-5 rounded-xl bg-slate-50/80 border border-slate-200/90 hover:border-indigo-300 hover:shadow-md transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />
              
              <div className="flex items-center justify-between mb-2">
                <span className="p-2 rounded-lg bg-indigo-50 border border-indigo-100">
                  {icons[idx]}
                </span>
                <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-semibold">
                  VERIFIED
                </span>
              </div>

              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight group-hover:text-indigo-600 transition-colors">
                {metric.number}
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wide mt-1">
                {metric.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {metric.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
