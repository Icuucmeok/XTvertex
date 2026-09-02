import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/websiteData';
import { ServiceItem } from '../types';
import { 
  Globe, 
  Smartphone, 
  Cpu, 
  Layers, 
  Cloud, 
  ShieldCheck, 
  Coins, 
  Palette, 
  TrendingUp, 
  Database, 
  Server, 
  Users, 
  ArrowRight, 
  Check, 
  Sparkles,
  X,
  Shield,
  Clock,
  Search,
  Share2,
  Briefcase
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenInquiry: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenInquiry }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-6 h-6" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      case 'Cloud': return <Cloud className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Coins': return <Coins className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'Database': return <Database className="w-6 h-6" />;
      case 'Server': return <Server className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'Search': return <Search className="w-6 h-6" />;
      case 'Share2': return <Share2 className="w-6 h-6" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      default: return <Globe className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 relative border-t border-slate-200/80">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            End-To-End Engineering Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            EVERYTHING YOUR BUSINESS <br />
            <span className="text-red-600">NEEDS TO THRIVE</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From greenfield architecture to scaling enterprise infrastructure, we build high-precision digital products engineered for velocity, reliability, and security.
          </p>
        </div>

        {/* 12 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <div
              key={service.id}
              className="relative rounded-2xl bg-white border border-slate-200/90 hover:border-red-300 hover:shadow-lg p-7 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
            >
              {service.popular && (
                <div className="absolute top-4 right-4 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-red-50 text-red-700 border border-red-200/80 rounded-full">
                  POPULAR
                </div>
              )}

              <div>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center mb-5 group-hover:scale-105 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 shadow-xs">
                  {getIcon(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 tracking-wide uppercase group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Features Bullets */}
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1"
                >
                  <span>Learn Details</span>
                  <ArrowRight className="w-3 h-3" />
                </button>

                <button
                  onClick={() => onOpenInquiry(`Service: ${service.title}`)}
                  className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-red-700 hover:text-white bg-red-50 hover:bg-red-600 border border-red-200/80 rounded-lg transition-all"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-white border border-slate-200 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
              Looking for a custom multi-discipline engineering squad?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              We assemble dedicated cross-functional teams with tech leads, UI/UX designers, backend architects, and QA engineers.
            </p>
          </div>
          <button
            onClick={() => onOpenInquiry('Custom Dedicated Engineering Squad')}
            className="shrink-0 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/25 transition-all flex items-center gap-2"
          >
            <span>Assemble Your Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-lg bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-[11px] font-mono text-red-600 font-bold uppercase tracking-widest">
                  {selectedService.category} Service
                </span>
                <h3 className="text-2xl font-black text-slate-900 uppercase">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {selectedService.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Key Capabilities
                </h4>
                <ul className="space-y-2">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  Standard Deliverables
                </h4>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((del, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-mono text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Kickoff within 48h</span>
              </div>

              <button
                onClick={() => {
                  const s = selectedService;
                  setSelectedService(null);
                  onOpenInquiry(`Service Scope: ${s.title}`);
                }}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md shadow-red-600/25 flex items-center gap-2"
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesSection;
