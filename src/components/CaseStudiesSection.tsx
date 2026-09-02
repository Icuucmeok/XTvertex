import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/websiteData';
import { CaseStudy } from '../types';
import { 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Layers, 
  TrendingUp, 
  Sparkles,
  X,
  Code
} from 'lucide-react';

interface CaseStudiesSectionProps {
  onOpenInquiry: (projectName?: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenInquiry }) => {
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Proven Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            WORK WE'RE <br />
            <span className="text-red-600">PROUD OF</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Explore how we engineered high-throughput software architectures, AI workflows, and digital platforms that produced millions in client value.
          </p>
        </div>

        {/* 6 Case Study Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <div
              key={study.id}
              className="bg-white border border-slate-200/90 hover:border-red-300 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-xs group"
            >
              <div>
                {/* Colored Top Header Banner */}
                <div className={`p-5 ${study.bannerColor} text-white`}>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-black/25 px-2 py-0.5 rounded">
                    {study.category}
                  </span>
                  <h3 className="text-lg font-black tracking-tight text-white uppercase mt-2 line-clamp-1 font-['Outfit']">
                    {study.title}
                  </h3>
                  <div className="text-xs text-white/90 font-medium line-clamp-1">
                    {study.client}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {study.description}
                  </p>

                  {/* Metrics Bar */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100">
                    {study.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-base font-black text-slate-900 font-mono">{m.value}</div>
                        <div className="text-[10px] text-red-600 font-bold uppercase">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {study.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-[10px] font-mono bg-slate-100 border border-slate-200 text-slate-600 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setActiveCaseStudy(study)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 transition-colors"
                >
                  <span>View Case Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5 text-red-600" />
                </button>

                <button
                  onClick={() => onOpenInquiry(`Case Study Inquiry: ${study.title}`)}
                  className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-700 hover:text-white bg-red-50 hover:bg-red-600 border border-red-200 rounded-lg transition-all shadow-xs"
                >
                  Build Similar
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {activeCaseStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setActiveCaseStudy(null)}
              className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-800 rounded-lg bg-slate-100 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`p-4 rounded-xl mb-4 ${activeCaseStudy.bannerColor} text-white`}>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest bg-black/30 px-2 py-0.5 rounded">
                {activeCaseStudy.category}
              </span>
              <h3 className="text-xl font-black text-white uppercase mt-1">
                {activeCaseStudy.title}
              </h3>
              <p className="text-xs text-white/90">{activeCaseStudy.client}</p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {activeCaseStudy.description}
            </p>

            <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 mb-6">
              {activeCaseStudy.metrics.map((m, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-xl font-black text-slate-900 font-mono">{m.value}</div>
                  <div className="text-xs text-red-600 font-bold uppercase">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest">
                Key Technical Achievements & Outcomes
              </h4>
              <ul className="space-y-2">
                {activeCaseStudy.outcomes.map((out, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500 font-mono">
                Tech: {activeCaseStudy.technologies.join(', ')}
              </div>
              <button
                onClick={() => {
                  const s = activeCaseStudy;
                  setActiveCaseStudy(null);
                  onOpenInquiry(`Project Blueprint: ${s.title}`);
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md shadow-red-600/25 flex items-center gap-2"
              >
                <span>Request Project Scoping</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CaseStudiesSection;
