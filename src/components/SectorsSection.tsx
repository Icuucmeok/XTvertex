import React from 'react';
import { SECTORS_LIST } from '../data/websiteData';
import { 
  Activity, 
  Landmark, 
  ShoppingBag, 
  Truck, 
  GraduationCap, 
  Building2, 
  Factory, 
  Utensils, 
  Film, 
  Shield, 
  Zap, 
  Sprout 
} from 'lucide-react';

export const SectorsSection: React.FC = () => {
  const getSectorIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Landmark': return <Landmark className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Truck': return <Truck className="w-5 h-5" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      case 'Factory': return <Factory className="w-5 h-5" />;
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'Film': return <Film className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Sprout': return <Sprout className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <section id="sectors" className="py-20 bg-slate-100/70 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Domain Mastery
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            DEEP EXPERTISE ACROSS <br />
            <span className="text-red-600">12+ SECTORS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            We understand the specific regulatory frameworks, workflow bottlenecks, and technical complexities of specialized industry verticals.
          </p>
        </div>

        {/* 12 Sectors Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {SECTORS_LIST.map((sector) => (
            <div
              key={sector.id}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-red-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-md shadow-xs group flex flex-col items-center text-center justify-between"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-red-600 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center mb-3 transition-colors">
                {getSectorIcon(sector.iconName)}
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 uppercase group-hover:text-red-600 transition-colors">
                  {sector.title}
                </h3>
                <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                  {sector.description}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 w-full text-[10px] font-mono text-slate-400 uppercase">
                {sector.sampleUseCases[0]}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SectorsSection;
