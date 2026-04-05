import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Package, MapPin, Clock, CheckCircle2, Truck, Ship, Plane, AlertCircle } from 'lucide-react';

export default function Tracking() {
  const [trackingId, setTrackingId] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    
    setStatus('loading');
    setTimeout(() => {
      if (trackingId.toUpperCase().startsWith('WS')) {
        setStatus('found');
      } else {
        setStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Shipment</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Enter your tracking number to get real-time updates on your package.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-xl mb-12 border border-slate-100 dark:border-slate-800">
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Enter Tracking ID (e.g., WS123456789)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-brand-blue outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-brand-blue text-white px-10 py-4 rounded-xl font-bold hover:bg-brand-blue/90 transition-all disabled:opacity-50"
            >
              {status === 'loading' ? 'Searching...' : 'Track Now'}
            </button>
          </form>
          <p className="mt-4 text-xs text-slate-400">
            Hint: Use a tracking ID starting with "WS" to see a successful result.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === 'found' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Summary Card */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="absolute inset-0 bg-brand-orange rounded-2xl blur-md"
                    />
                    <motion.div
                      animate={{ 
                        y: [0, -4, 0],
                        rotate: [0, 2, -2, 0]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="relative w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0 border border-brand-orange/20"
                    >
                      <Package size={24} />
                    </motion.div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">Status</div>
                    <div className="flex items-center gap-2 text-brand-orange font-bold text-xl">
                      <Truck size={20} className="animate-pulse" /> In Transit
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">Estimated Delivery</div>
                  <div className="font-bold text-xl">Oct 28, 2026</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 mb-1">Current Location</div>
                  <div className="font-bold text-xl">Singapore Hub</div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-bold mb-8">Shipment History</h3>
                <div className="space-y-8 relative">
                  <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800" />
                  
                  {[
                    { status: 'In Transit', loc: 'Singapore International Hub', time: 'Oct 25, 14:20', done: true, current: true },
                    { status: 'Cleared Customs', loc: 'Singapore Customs', time: 'Oct 25, 09:15', done: true },
                    { status: 'Arrived at Port', loc: 'Port of Singapore', time: 'Oct 24, 22:40', done: true },
                    { status: 'Departed Origin', loc: 'Shanghai Port, China', time: 'Oct 20, 10:00', done: true },
                    { status: 'Shipment Picked Up', loc: 'Shanghai, China', time: 'Oct 19, 16:30', done: true },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-6 relative z-10">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        step.current ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/30' : 
                        step.done ? 'bg-brand-blue/10 text-brand-blue' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {step.done ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className={`font-bold ${step.current ? 'text-brand-orange' : ''}`}>{step.status}</h4>
                          <span className="text-xs text-slate-400">{step.time}</span>
                        </div>
                        <p className="text-sm text-slate-500">{step.loc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 dark:bg-red-900/20 p-8 rounded-3xl border border-red-100 dark:border-red-900/30 text-center"
            >
              <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
              <h3 className="text-xl font-bold text-red-900 dark:text-red-400 mb-2">Tracking ID Not Found</h3>
              <p className="text-red-700 dark:text-red-300/70">
                We couldn't find any shipment matching that ID. Please check the number and try again.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
