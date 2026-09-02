import React, { useState } from 'react';
import { SoftwareProduct } from '../types';
import { 
  X, 
  Play, 
  CheckCircle2, 
  ShoppingCart, 
  Plus, 
  Trash2, 
  Search, 
  Printer, 
  User, 
  Activity, 
  Truck, 
  DollarSign, 
  Calendar,
  Layers,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface ProductDemoModalProps {
  product: SoftwareProduct;
  onClose: () => void;
  onInquire: (productTitle: string) => void;
}

export const ProductDemoModal: React.FC<ProductDemoModalProps> = ({
  product,
  onClose,
  onInquire,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive' | 'specs'>('interactive');

  // Interactive demo states for POS simulator
  const [cart, setCart] = useState<{ name: string; price: number; qty: number }[]>([
    { name: 'Antibiotic 500mg (Batch #204)', price: 18.50, qty: 2 },
    { name: 'Multivitamin Formula Plus', price: 24.00, qty: 1 },
  ]);
  const [selectedTable, setSelectedTable] = useState('Table 04');
  const [patientQueue, setPatientQueue] = useState([
    { token: 'T-101', name: 'Zubair Ahmed', doctor: 'Dr. Sarah (Cardio)', status: 'In Consultation', wait: '5 min' },
    { token: 'T-102', name: 'Fatima Noor', doctor: 'Dr. Tariq (Pediatrics)', status: 'Waiting in OPD', wait: '12 min' },
    { token: 'T-103', name: 'Michael Vance', doctor: 'Dr. Sarah (Cardio)', status: 'Lab Diagnostics', wait: '18 min' },
  ]);

  const addItemToCart = (name: string, price: number) => {
    const existing = cart.find(i => i.name === name);
    if (existing) {
      setCart(cart.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { name, price, qty: 1 }]);
    }
  };

  const totalCart = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        
        {/* Header Bar */}
        <div className={`p-4 sm:p-5 flex items-center justify-between border-b border-white/10 ${product.headerColor}`}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-black/20 backdrop-blur-xs">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black tracking-tight text-white uppercase font-['Outfit']">
                  {product.title}
                </h3>
                {product.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-white/20 text-white rounded">
                    {product.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-white/90 font-medium">
                {product.subtitle} • Interactive Live Sandbox
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-black/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Sub-navigation */}
        <div className="bg-slate-100 px-6 py-2.5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('interactive')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                activeTab === 'interactive'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Interactive UI Simulator</span>
            </button>
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'overview'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              System Overview
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'specs'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              Architecture & API
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Sandbox Mode: v4.8 Active</span>
          </div>
        </div>

        {/* Modal Body Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50">
          
          {/* TAB 1: INTERACTIVE SIMULATOR */}
          {activeTab === 'interactive' && (
            <div className="space-y-4">
              
              {/* Product specific interactive demo widgets */}
              {product.demoType === 'hospital' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
                    <div>
                      <span className="text-[11px] font-mono text-red-600 font-bold uppercase">OPD Reception & Triage Engine</span>
                      <h4 className="text-base font-bold text-slate-900">Live Patient Intake & Diagnostic Queue</h4>
                    </div>
                    <button
                      onClick={() => setPatientQueue([
                        ...patientQueue,
                        { token: `T-${104 + patientQueue.length}`, name: 'New Patient (Walk-in)', doctor: 'Dr. Tariq', status: 'Registered', wait: 'Just now' }
                      ])}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-1.5 shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Admit Patient</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
                    <table className="w-full text-left text-xs text-slate-700">
                      <thead className="bg-slate-100 text-slate-600 uppercase tracking-wider text-[10px] font-mono border-b border-slate-200">
                        <tr>
                          <th className="p-3">Token #</th>
                          <th className="p-3">Patient Name</th>
                          <th className="p-3">Attending Consultant</th>
                          <th className="p-3">Current Status</th>
                          <th className="p-3">Wait Time</th>
                          <th className="p-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {patientQueue.map((pat, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="p-3 font-bold text-red-600">{pat.token}</td>
                            <td className="p-3 text-slate-900 font-sans font-medium">{pat.name}</td>
                            <td className="p-3 text-slate-600">{pat.doctor}</td>
                            <td className="p-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                {pat.status}
                              </span>
                            </td>
                            <td className="p-3 text-slate-500">{pat.wait}</td>
                            <td className="p-3 text-right">
                              <button className="text-[11px] text-red-600 hover:underline font-semibold">
                                View EMR
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {product.demoType === 'restaurant' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Table 01', 'Table 02', 'Table 03', 'Table 04', 'Table 05', 'VIP Lounge', 'Patio 01', 'Patio 02'].map((tbl) => (
                      <button
                        key={tbl}
                        onClick={() => setSelectedTable(tbl)}
                        className={`p-3.5 rounded-xl border text-left transition-all ${
                          selectedTable === tbl
                            ? 'bg-red-50 border-red-500 text-red-900 shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-xs font-mono font-bold">{tbl}</div>
                        <div className="text-[10px] text-emerald-600 font-medium mt-1">● Active Order (3 items)</div>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-xs">
                    <div>
                      <div className="text-xs font-bold text-slate-900 mb-2">Quick Menu Dispatch for {selectedTable}</div>
                      <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => addItemToCart('Steak with Peppercorn', 24.00)} className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left text-xs text-slate-900">
                          <div className="font-semibold">Ribeye Steak</div>
                          <div className="text-red-600 font-mono font-bold">$24.00</div>
                        </button>
                        <button onClick={() => addItemToCart('Truffle Pasta', 16.50)} className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left text-xs text-slate-900">
                          <div className="font-semibold">Truffle Pasta</div>
                          <div className="text-red-600 font-mono font-bold">$16.50</div>
                        </button>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <div className="text-xs font-bold text-slate-600 mb-1">Kitchen Display (KDS) Status</div>
                      <div className="text-xs text-emerald-700 font-medium">Order #889 sent to Chef Station 2 (Grill)</div>
                      <div className="text-[11px] text-slate-500 mt-1 font-mono">Estimated Prep: 11 mins</div>
                    </div>
                  </div>
                </div>
              )}

              {/* General POS / Retail / Universal simulator */}
              {(product.demoType === 'pos' || product.demoType === 'general' || product.demoType === 'ecommerce' || product.demoType === 'accounting' || product.demoType === 'erp' || product.demoType === 'logistics') && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Left: Quick Actions & Catalog */}
                  <div className="md:col-span-7 space-y-3">
                    <div className="p-3 bg-white border border-slate-300 rounded-xl flex items-center gap-2 shadow-xs">
                      <Search className="w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Scan Barcode or Search SKU / Product item..."
                        className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
                      />
                    </div>

                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Sample Catalog Quick-Tap
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { name: 'Ultra Wireless Barcode Scanner', price: 45.00, sku: 'SKU-892' },
                        { name: 'Thermal Receipt Rolls (50x)', price: 19.99, sku: 'SKU-410' },
                        { name: 'Biometric Attendance Reader', price: 89.00, sku: 'SKU-112' },
                        { name: 'Enterprise Cloud Backup Module', price: 35.00, sku: 'SKU-602' },
                        { name: 'Smart POS Thermal Printer', price: 65.00, sku: 'SKU-990' },
                        { name: 'RFID Proximity Keycards (100x)', price: 29.50, sku: 'SKU-315' },
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => addItemToCart(item.name, item.price)}
                          className="p-3 bg-white border border-slate-200 hover:border-red-400 rounded-xl text-left transition-all hover:shadow-xs group"
                        >
                          <div className="text-[10px] font-mono text-slate-400">{item.sku}</div>
                          <div className="text-xs font-semibold text-slate-800 group-hover:text-red-600 line-clamp-1 mt-0.5">
                            {item.name}
                          </div>
                          <div className="text-xs font-mono font-bold text-red-600 mt-1">
                            ${item.price.toFixed(2)}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right: Real-Time Cart & Bill Invoice */}
                  <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                          <ShoppingCart className="w-4 h-4 text-red-600" />
                          <span className="text-xs font-bold text-slate-900 uppercase">Checkout Register</span>
                        </div>
                        <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-semibold">
                          Invoice #XT-9402
                        </span>
                      </div>

                      <div className="mt-3 space-y-2 max-h-44 overflow-y-auto pr-1">
                        {cart.length === 0 ? (
                          <div className="text-center py-6 text-xs text-slate-400">
                            Cart is empty. Tap any item to add.
                          </div>
                        ) : (
                          cart.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                              <div>
                                <div className="font-medium text-slate-800 line-clamp-1">{item.name}</div>
                                <div className="text-[10px] text-slate-500 font-mono">
                                  ${item.price.toFixed(2)} x {item.qty}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold text-slate-900">
                                  ${(item.price * item.qty).toFixed(2)}
                                </span>
                                <button
                                  onClick={() => setCart(cart.filter((_, i) => i !== idx))}
                                  className="text-slate-400 hover:text-rose-600"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Subtotal:</span>
                        <span className="font-mono text-slate-800">${totalCart.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Tax / GST (5%):</span>
                        <span className="font-mono text-slate-800">${(totalCart * 0.05).toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-100">
                        <span>Total Payable:</span>
                        <span className="font-mono text-red-600">${(totalCart * 1.05).toFixed(2)}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button
                          onClick={() => alert('Demo simulated receipt printed!')}
                          className="py-2 px-3 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg flex items-center justify-center gap-1.5"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print Slip</span>
                        </button>
                        <button
                          onClick={() => {
                            alert('Payment successfully processed via XT CronosPay gateway!');
                            setCart([]);
                          }}
                          className="py-2 px-3 text-xs font-bold bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <DollarSign className="w-3.5 h-3.5" />
                          <span>Charge Card</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
                <h4 className="text-base font-bold text-slate-900 mb-2">Product Description</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.shortDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3">
                  Included Feature Modules
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5 text-xs text-slate-700 shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SPECS & ARCHITECTURE */}
          {activeTab === 'specs' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4 shadow-xs">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Technology Stack & System Requirements
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.techStack.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-mono text-red-700 font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-2 font-mono">
                  <div>• Deployment: Docker containerized / Cloud VPS / Local On-Premise Server</div>
                  <div>• Database: PostgreSQL 16+ / MySQL 8.0+</div>
                  <div>• Security: JWT Authentication, Role-based granular permissions, Data backups</div>
                  <div>• Licensing: Full lifetime code license & optional annual SLA support</div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer with Price and Acquisition CTAs */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
              {product.price}
            </div>
            <div className="text-xs text-slate-500">
              <div className="font-semibold text-slate-800">{product.pricingPeriod || '/ license'}</div>
              <div>Includes source code + setup guide</div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors shadow-xs"
            >
              Close Demo
            </button>
            <button
              onClick={() => {
                const title = product.title;
                onClose();
                onInquire(`Software License Purchase: ${title}`);
              }}
              className="w-1/2 sm:w-auto px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md shadow-red-600/25 transition-all flex items-center justify-center gap-2"
            >
              <span>Deploy This Product</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDemoModal;
