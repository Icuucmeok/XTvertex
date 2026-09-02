import React, { useState } from 'react';
import { XTLogo } from './XTLogo';
import { 
  ShieldCheck, 
  Globe2, 
  Users, 
  Award, 
  Check, 
  Building, 
  Target, 
  Eye, 
  HeartHandshake,
  ArrowRight
} from 'lucide-react';

interface AboutSectionProps {
  onOpenInquiry: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'values'>('mission');

  return (
    <section id="about" className="py-20 bg-slate-100/70 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Narrative & Tabs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
              Engineering Heritage
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight leading-tight">
              PAKISTAN'S MOST TRUSTED <br />
              <span className="text-red-600">SOFTWARE ENGINEERING PARTNER</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Founded with the singular mission to deliver world-class digital craftsmanship, XT operates state-of-the-art engineering centers in Pakistan serving enterprises across North America, Europe, the Middle East, and Asia-Pacific.
            </p>

            {/* Interactive Tabs */}
            <div className="pt-2">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                    activeTab === 'mission'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Our Mission</span>
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                    activeTab === 'vision'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Our Vision</span>
                </button>
                <button
                  onClick={() => setActiveTab('values')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                    activeTab === 'values'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>Our Values</span>
                </button>
              </div>

              <div className="p-5 mt-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 shadow-xs">
                {activeTab === 'mission' && (
                  <p className="leading-relaxed">
                    To empower enterprises and visionary founders worldwide with resilient software engineering, turnkey industry-ready products, and transformative AI systems that fuel hyper-scale business growth.
                  </p>
                )}
                {activeTab === 'vision' && (
                  <p className="leading-relaxed">
                    To be the foremost global benchmark for software engineering excellence from South Asia, known for pristine code quality, zero-defect production systems, and trustworthy long-term partnerships.
                  </p>
                )}
                {activeTab === 'values' && (
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-red-600" />
                      <span><strong>Craftsmanship First:</strong> Every line of code is treated as an architectural artifact.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-red-600" />
                      <span><strong>Radical Transparency:</strong> Direct engineer access and zero hidden surprises.</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-red-600" />
                      <span><strong>Customer Obsession:</strong> We succeed only when our clients generate tangible ROI.</span>
                    </li>
                  </ul>
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenInquiry}
                className="px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-all flex items-center gap-2 shadow-xs"
              >
                <span>Schedule an Executive Call</span>
                <ArrowRight className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>

          {/* Right Column: 4 Credential Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition-all flex items-start gap-4 shadow-xs">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase">ISO 9001:2015 Certified</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Internationally certified software development lifecycle, continuous quality audits, and automated security verification.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition-all flex items-start gap-4 shadow-xs">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase">Global Timezone Overlap</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Full 4-8 hours real-time daily overlap with US (EST/PST), UK (GMT), Gulf (GST), and European (CET) working hours.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition-all flex items-start gap-4 shadow-xs">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase">Top 1% Senior Tech Talent</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Hand-selected engineers from Pakistan's elite universities (NUST, FAST, LUMS) with extensive international project tenure.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 hover:shadow-md transition-all flex items-start gap-4 shadow-xs">
              <div className="p-3 rounded-xl bg-red-50 text-red-600 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase">100% IP & Source Code Escrow</h4>
                <p className="text-xs text-slate-600 mt-1">
                  Full intellectual property transfer with day-one GitHub/GitLab repository ownership and complete technical documentation.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
