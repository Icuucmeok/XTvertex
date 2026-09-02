import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Zap, DollarSign, Clock, Users } from 'lucide-react';

interface InteractiveEstimatorModalProps {
  onClose: () => void;
  onSubmitEstimate: (details: string) => void;
}

export const InteractiveEstimatorModal: React.FC<InteractiveEstimatorModalProps> = ({
  onClose,
  onSubmitEstimate,
}) => {
  const [platform, setPlatform] = useState<'web' | 'mobile' | 'both' | 'erp'>('both');
  const [designLevel, setDesignLevel] = useState<'standard' | 'custom' | 'enterprise'>('custom');
  const [scale, setScale] = useState<'mvp' | 'growth' | 'enterprise'>('growth');
  const [features, setFeatures] = useState<string[]>([
    'User Auth & Roles',
    'Payment Gateway (Stripe/Cards)',
    'Admin Analytics Dashboard',
  ]);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  const allFeatures = [
    { id: 'User Auth & Roles', cost: 150, time: 0.5 },
    { id: 'Payment Gateway (Stripe/Cards)', cost: 200, time: 0.5 },
    { id: 'Admin Analytics Dashboard', cost: 250, time: 1 },
    { id: 'AI / LLM Conversational Agent', cost: 350, time: 1 },
    { id: 'Real-Time Chat & Push Alerts', cost: 200, time: 0.5 },
    { id: 'Multi-Branch Inventory & Barcode', cost: 300, time: 1 },
    { id: 'GPS Live Tracking & Maps', cost: 250, time: 1 },
    { id: 'Automated Invoicing & VAT/Tax', cost: 200, time: 0.5 },
    { id: 'Multi-Language / Localization', cost: 150, time: 0.5 },
    { id: 'Offline Sync & Local DB Cache', cost: 200, time: 0.5 },
  ];

  const toggleFeature = (fId: string) => {
    if (features.includes(fId)) {
      setFeatures(features.filter(f => f !== fId));
    } else {
      setFeatures([...features, fId]);
    }
  };

  // Calculation formulas
  const platformCost = platform === 'web' ? 450 : platform === 'mobile' ? 650 : platform === 'both' ? 950 : 1200;
  const platformTime = platform === 'web' ? 2 : platform === 'mobile' ? 3 : platform === 'both' ? 4 : 6;

  const designCost = designLevel === 'standard' ? 150 : designLevel === 'custom' ? 300 : 500;
  const designTime = designLevel === 'standard' ? 0.5 : designLevel === 'custom' ? 1 : 2;

  const featureCost = features.reduce((acc, fId) => {
    const item = allFeatures.find(f => f.id === fId);
    return acc + (item ? item.cost : 0);
  }, 0);

  const featureTime = features.reduce((acc, fId) => {
    const item = allFeatures.find(f => f.id === fId);
    return acc + (item ? item.time : 0);
  }, 0);

  const totalCost = platformCost + designCost + featureCost;
  const totalWeeks = Math.max(2, Math.round(platformTime + designTime + featureTime * 0.5));

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = `Estimated Scope: Platform: ${platform}, Design: ${designLevel}, Features: [${features.join(', ')}], Estimated: $${totalCost}, Timeline: ~${totalWeeks} Weeks. Name: ${contactName}, Email: ${contactEmail}`;
    onSubmitEstimate(summary);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-red-50 border border-red-200/80 text-[11px] font-mono font-bold text-red-700 uppercase">
            Real-Time Scope Calculator
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
            PROJECT COST & TIMELINE ESTIMATOR
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Configure your technical requirements to generate instant engineering milestone estimates.
          </p>
        </div>

        <form onSubmit={handleSend} className="space-y-6">
          
          {/* Step 1: Target Platform */}
          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              1. Select Target Platform
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'web', label: 'Web Application', sub: 'React / Next.js' },
                { id: 'mobile', label: 'Mobile Apps', sub: 'iOS & Android (Flutter)' },
                { id: 'both', label: 'Web + Mobile', sub: 'Unified Backend' },
                { id: 'erp', label: 'Custom ERP / POS', sub: 'Enterprise Hub' },
              ].map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setPlatform(p.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    platform === p.id
                      ? 'bg-red-50 border-red-600 text-red-950 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold">{p.label}</div>
                  <div className="text-[10px] text-slate-500">{p.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Design & Polish Level */}
          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              2. UI/UX Design Depth
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'standard', label: 'Clean System UI', sub: 'Pre-built components' },
                { id: 'custom', label: 'Bespoke Figma UI', sub: 'Custom Brand & Tokens' },
                { id: 'enterprise', label: 'Design System & Motion', sub: 'Complete UI Kit' },
              ].map((d) => (
                <button
                  type="button"
                  key={d.id}
                  onClick={() => setDesignLevel(d.id as any)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    designLevel === d.id
                      ? 'bg-red-50 border-red-600 text-red-950 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold">{d.label}</div>
                  <div className="text-[10px] text-slate-500">{d.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Required Add-on Modules */}
          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              3. Required Modules & Feature Capabilities
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allFeatures.map((f) => {
                const isSelected = features.includes(f.id);
                return (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => toggleFeature(f.id)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-red-50 border-red-600 text-red-950 font-medium'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                        isSelected ? 'bg-red-600 border-red-600 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                      <span>{f.id}</span>
                    </div>
                    <span className="font-mono text-[11px] text-slate-500 font-semibold">+${f.cost}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calculation Live Output Box */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-3 gap-4 text-center text-white shadow-md">
            <div>
              <div className="text-[11px] uppercase font-mono text-slate-400">Estimated Budget</div>
              <div className="text-2xl sm:text-3xl font-black text-white font-mono mt-0.5">
                ${totalCost}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase font-mono text-slate-400">Sprint Delivery</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono mt-0.5">
                ~{totalWeeks} Weeks
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase font-mono text-slate-400">Dedicated Squad</div>
              <div className="text-2xl sm:text-3xl font-black text-white font-mono mt-0.5">
                2-4 Devs
              </div>
            </div>
          </div>

          {/* Contact and Submit Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Email or WhatsApp *</label>
              <input
                type="text"
                required
                placeholder="Email or +92 300 0000000"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-600 focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/25 transition-all flex items-center justify-center gap-2"
          >
            <span>Lock In Estimate & Request Technical Blueprint</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};

export default InteractiveEstimatorModal;
