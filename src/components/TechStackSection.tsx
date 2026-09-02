import React, { useState } from 'react';
import { TECH_STACK } from '../data/websiteData';
import { TechItem } from '../types';
import { 
  Code2, 
  Layers, 
  Server, 
  Smartphone, 
  Database, 
  Cloud, 
  Sparkles,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Database', 'Cloud & DevOps', 'AI & Data'];

  const filteredTech = TECH_STACK.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="technologies" className="py-20 bg-slate-100/70 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Modern Engineering Stack
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            TECHNOLOGIES <br />
            <span className="text-red-600">WE MASTER</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            We build with modern, resilient, and enterprise-grade tech ecosystems ensuring long-term code longevity, security, and effortless scaling.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-slate-200 hover:border-red-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-md group text-center flex flex-col items-center justify-between shadow-xs"
            >
              <div className="w-full flex justify-end">
                {tech.badge && (
                  <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200/80">
                    {tech.badge}
                  </span>
                )}
              </div>

              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 group-hover:text-red-600 group-hover:border-red-300 flex items-center justify-center my-3 transition-colors">
                <Code2 className="w-6 h-6" />
              </div>

              <div className="w-full">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                  {tech.name}
                </h4>
                <p className="text-[10px] text-slate-500 uppercase font-mono mt-0.5">
                  {tech.category}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStackSection;
