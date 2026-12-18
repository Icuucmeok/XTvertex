import React, { useState } from 'react';
import { XTLogo } from './XTLogo';
import { 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Globe2, 
  Send, 
  Check, 
  Linkedin, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Building2
} from 'lucide-react';
import { GLOBAL_LOCATIONS, COMPANY_CONTACT } from '../data/websiteData';

interface FooterProps {
  onOpenInquiry: (subject?: string) => void;
  onNotify: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry, onNotify }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    onNotify('Subscribed! You will receive tech whitepapers and product release notes.');
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 relative">
      
      {/* Top Newsletter & Fast Track Strip */}
      <div className="border-b border-slate-800 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-['Outfit']">
              STAY AHEAD OF ENTERPRISE TECH
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Subscribe to our monthly architectural insights, AI whitepapers, and software release digests.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Thank you! You are subscribed to XT Engineering Insights.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your corporate work email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4 py-3 bg-slate-800/90 border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-red-500 flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md shadow-red-600/30 transition-all flex items-center justify-center gap-2 shrink-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Global Locations Banner */}
      <div className="border-b border-slate-800/80 bg-slate-950/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-red-500" />
              <span className="text-xs font-bold font-mono uppercase tracking-widest text-slate-200">
                Global Office Locations & Hubs
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Serving clients seamlessly across global timezones
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {GLOBAL_LOCATIONS.map((loc, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-red-500/60 transition-colors flex items-start gap-2.5"
              >
                <div className="text-lg leading-none mt-0.5">{loc.flag}</div>
                <div>
                  <div className="text-xs font-bold text-white leading-tight">
                    {loc.city}, <span className="text-red-400">{loc.shortCountry}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {loc.country}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="inline-block" aria-label="XT Home">
              <XTLogo size={42} showText={false} isDarkBackground={true} />
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Global software engineering house and enterprise product laboratory. Building high-load architectures, bespoke ERP solutions, and AI models for international enterprises.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/xt-vertex-784a8b3a7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="XT Vertex on LinkedIn"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700/80 hover:border-red-500 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/xtvertex/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="XT Vertex on Instagram"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700/80 hover:border-red-500 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/XTvertex"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="XT Vertex on Facebook"
                className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700/80 hover:border-red-500 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 text-xs space-y-1.5 font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>ISO 9001:2015 Certified QA Standards</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-red-400" />
                <span>24/7 Global Timezone Coverage</span>
              </div>
            </div>
          </div>

          {/* Column 2: Software Products */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Ready Products
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT Medisync Pro (Hospital)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT RestoPlus ERP (Restaurant)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT Cloud POS System (Retail)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT Square Supermarket ERP</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT AccountPro (Accounting)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT LogiFleet (Transport GPS)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT CronosPay (Gateway)</a></li>
              <li><a href="#products" className="hover:text-red-400 transition-colors">XT EduPro Portal (LMS)</a></li>
            </ul>
          </div>

          {/* Column 3: Engineering Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Services & Growth
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#seo-smm" className="text-red-400 font-bold hover:text-red-300 transition-colors flex items-center gap-1.5"><span>🚀 LaunchPilot SEO & SMM ($20 - $79)</span></a></li>
              <li><a href="#hire-us" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">🔥 Hire Dedicated Staff ($99 - $999/mo)</a></li>
              <li><a href="#growth-engine" className="hover:text-red-400 transition-colors">Meta Ads (Facebook & IG)</a></li>
              <li><a href="#growth-engine" className="hover:text-red-400 transition-colors">TikTok Ads & Viral UGC</a></li>
              <li><a href="#growth-engine" className="hover:text-red-400 transition-colors">Technical & Enterprise SEO</a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">Web Development (Next.js/React)</a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">Mobile Apps (iOS & Android)</a></li>
              <li><a href="#growth-engine" className="hover:text-red-400 transition-colors">Online Business Consulting</a></li>
              <li><a href="#services" className="hover:text-red-400 transition-colors">Custom ERP & CRM Systems</a></li>
              <li><a href="#faq-hub" className="text-slate-300 hover:text-white font-medium transition-colors">FAQ & Knowledge Base</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Locations */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-200">Offices & Labs:</strong>
                  <div className="text-slate-400">London • New York • Islamabad • Riyadh • Dubai</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400 shrink-0" />
                <a
                  href={COMPANY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  WhatsApp: {COMPANY_CONTACT.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a href={`mailto:${COMPANY_CONTACT.email}`} className="hover:text-red-400">
                  {COMPANY_CONTACT.email}
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenInquiry('General Technical Inquiry')}
                  className="w-full py-2 px-3 text-xs font-bold uppercase tracking-wider text-red-300 hover:text-white bg-red-950/60 hover:bg-red-600 border border-red-700/50 rounded-lg transition-all text-center"
                >
                  Direct Inquiry Desk
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Copyright */}
        <div className="pt-12 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} XT Technologies. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">IP Security Escrow</a>
            <a href="#" className="hover:text-slate-300 transition-colors">SLA Agreement</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
