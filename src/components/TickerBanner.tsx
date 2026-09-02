import React from 'react';
import { Sparkles, Zap, Shield, Globe, Cpu, Smartphone, Layers, Server } from 'lucide-react';

export const TickerBanner: React.FC = () => {
  const tickerItems = [
    { icon: <Zap className="w-4 h-4 text-indigo-400" />, text: 'DEDICATED DEVELOPERS' },
    { icon: <Globe className="w-4 h-4 text-indigo-400" />, text: 'WEB APPLICATION ARCHITECTURE' },
    { icon: <Smartphone className="w-4 h-4 text-indigo-400" />, text: 'IOS & ANDROID MOBILE APPS' },
    { icon: <Layers className="w-4 h-4 text-indigo-400" />, text: 'CUSTOM ENTERPRISE ERP & CRM' },
    { icon: <Cpu className="w-4 h-4 text-indigo-400" />, text: 'AI & MACHINE LEARNING INTEGRATION' },
    { icon: <Server className="w-4 h-4 text-indigo-400" />, text: 'CLOUD INFRASTRUCTURE & DEVOPS' },
    { icon: <Shield className="w-4 h-4 text-indigo-400" />, text: 'CYBERSECURITY & PEN TESTING' },
    { icon: <Sparkles className="w-4 h-4 text-indigo-400" />, text: '250+ PRODUCTION SYSTEMS DELIVERED' },
    { icon: <Globe className="w-4 h-4 text-indigo-400" />, text: 'SERVICING CLIENTS IN 22+ COUNTRIES' },
  ];

  return (
    <div className="relative w-full bg-slate-900 text-white py-3 overflow-hidden border-y border-slate-800 shadow-xs">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 mx-6 font-extrabold tracking-widest text-xs uppercase font-['Outfit'] select-none text-slate-100"
          >
            {item.icon}
            <span>{item.text}</span>
            <span className="text-slate-600 text-sm ml-3">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TickerBanner;
