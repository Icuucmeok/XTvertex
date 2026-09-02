import React, { useState, useMemo } from 'react';
import { SOFTWARE_PRODUCTS_LIST } from '../data/websiteData';
import { SoftwareProduct } from '../types';
import { ProductDemoModal } from './ProductDemoModal';
import { 
  Search, 
  Sparkles, 
  Check, 
  Play, 
  ArrowRight, 
  Zap, 
  ExternalLink,
  Layers,
  Filter,
  Code
} from 'lucide-react';

interface ProductsCatalogProps {
  onOpenInquiry: (productName?: string) => void;
  onOpenEstimator: () => void;
}

export const ProductsCatalog: React.FC<ProductsCatalogProps> = ({
  onOpenInquiry,
  onOpenEstimator,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [demoProduct, setDemoProduct] = useState<SoftwareProduct | null>(null);

  const categories = [
    'All',
    'Healthcare',
    'Retail & POS',
    'ERP & Finance',
    'Logistics & Fleet',
    'Education & LMS',
    'Real Estate',
    'AI & Enterprise',
  ];

  const filteredProducts = useMemo(() => {
    return SOFTWARE_PRODUCTS_LIST.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="products" className="py-20 bg-slate-100/70 relative border-t border-slate-200/80">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-widest text-red-700 uppercase">
            Turnkey Production Systems
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase tracking-tight">
            INDUSTRY-READY <br />
            <span className="text-red-600">SOFTWARE PRODUCTS</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Pre-built, battle-tested software systems and turnkey enterprise platforms ready for instant deployment, customization, and lifetime ownership.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {category}
                {category === 'All' && ` (${SOFTWARE_PRODUCTS_LIST.length})`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products, ERP, POS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* 20+ Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200/90 hover:border-red-300 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-xs group"
            >
              <div>
                {/* Colored Top Header Bar */}
                <div className={`p-4 ${product.headerColor} transition-transform duration-300 relative text-white`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest bg-black/25 px-2 py-0.5 rounded backdrop-blur-xs text-white">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/25 px-2 py-0.5 rounded text-white backdrop-blur-xs">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-black tracking-tight text-white uppercase mt-2 line-clamp-1 font-['Outfit']">
                    {product.title}
                  </h3>
                  <div className="text-[11px] text-white/90 font-medium line-clamp-1">
                    {product.subtitle}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  {/* Price and Metric Bar */}
                  <div className="flex items-baseline justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-slate-900 font-mono">{product.price}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{product.pricingPeriod}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                      {product.metrics}
                    </span>
                  </div>

                  {/* Short Description */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {product.shortDesc}
                  </p>

                  {/* Key Features */}
                  <ul className="space-y-1.5 pt-1">
                    {product.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1 pt-2">
                    {product.techStack.slice(0, 3).map((tech, idx) => (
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

              {/* Card Footer CTAs */}
              <div className="p-4 bg-slate-50/80 border-t border-slate-100 grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDemoProduct(product)}
                  className="py-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Play className="w-3 h-3 fill-current text-red-600" />
                  <span>Live Demo</span>
                </button>

                <button
                  onClick={() => onOpenInquiry(`Product Purchase/Inquiry: ${product.title} (${product.price})`)}
                  className="py-2 px-3 text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-xs transition-all flex items-center justify-center gap-1"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No results fallback */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl p-8 max-w-md mx-auto shadow-sm">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-slate-900">No matching products found</h4>
            <p className="text-xs text-slate-600 mt-1 mb-4">
              We can build a custom tailored solution matching your specific industry workflow.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Callout Banner */}
        <div className="mt-16 rounded-2xl bg-white border border-slate-200 p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200/80 text-xs font-mono font-bold tracking-wider text-red-700 uppercase">
              Bespoke Software Architecture
            </div>
            
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 uppercase tracking-tight">
              NEED A CUSTOM PRODUCT OR CAN'T FIND WHAT YOU'RE LOOKING FOR?
            </h3>
            
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl">
              Our solutions architects and senior engineering squads build custom high-load platforms, specialized ERPs, and AI workflows tailored precisely to your company's operational requirements.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onOpenInquiry('Custom Bespoke Product Build Request')}
                className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md shadow-red-600/25 transition-all flex items-center gap-2"
              >
                <span>Request Custom Build</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenEstimator}
                className="px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-xl transition-all flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-red-600" />
                <span>Calculate Custom Cost</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Live Demo Modal popup */}
      {demoProduct && (
        <ProductDemoModal
          product={demoProduct}
          onClose={() => setDemoProduct(null)}
          onInquire={onOpenInquiry}
        />
      )}
    </section>
  );
};

export default ProductsCatalog;
