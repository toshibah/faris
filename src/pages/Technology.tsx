import { motion } from 'motion/react';
import { Cpu, Globe, Database, Shield, Zap, Rocket, BarChart3, Search, Code } from 'lucide-react';

export default function Technology() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
              <Cpu size={14} />
              Digital Innovation
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
              Intelligent Logistics Powered by <span className="text-brand-blue">AI</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              At World Speed, we don't just move goods; we move data. Our technology stack is designed to optimize every aspect of the supply chain, from predictive routing to blockchain-secured tracking.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <Zap className="text-brand-orange mb-4" />
                <h4 className="font-bold mb-2">Real-time Data</h4>
                <p className="text-xs text-slate-500">Instant updates across all touchpoints.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <Shield className="text-brand-blue mb-4" />
                <h4 className="font-bold mb-2">Secure Tech</h4>
                <p className="text-xs text-slate-500">Enterprise-grade encryption for your data.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[4rem] bg-brand-blue/5 flex items-center justify-center p-12 overflow-hidden relative">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-blue via-transparent to-transparent" />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-2 border-dashed border-brand-blue/20 rounded-full flex items-center justify-center"
              >
                <div className="w-3/4 h-3/4 border-2 border-dashed border-brand-orange/20 rounded-full flex items-center justify-center">
                  <Globe className="w-24 h-24 text-brand-blue" />
                </div>
              </motion.div>
              {/* Floating Icons */}
              {[Database, BarChart3, Search, Code].map((Icon, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -15, 0],
                    x: [0, 10, 0]
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`absolute p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl z-10 ${
                    i === 0 ? 'top-10 left-10' :
                    i === 1 ? 'top-10 right-10' :
                    i === 2 ? 'bottom-10 left-10' : 'bottom-10 right-10'
                  }`}
                >
                  <Icon className={i % 2 === 0 ? 'text-brand-orange' : 'text-brand-blue'} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Smart Routing AI',
              desc: 'Our proprietary algorithms analyze traffic, weather, and historical data to find the most efficient delivery paths.',
              icon: <Rocket />
            },
            {
              title: 'Blockchain Tracking',
              desc: 'Immutable ledger technology ensures transparency and security for every shipment in our network.',
              icon: <Shield />
            },
            {
              title: 'IoT Fleet Monitoring',
              desc: 'Every vehicle in our fleet is equipped with IoT sensors for real-time health and location monitoring.',
              icon: <BarChart3 />
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Innovation Quote */}
        <div className="mt-32 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">
            "Innovation is the engine that drives World Speed. We don't just follow trends; we set the standard for the future of logistics."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200" />
            <div className="text-left">
              <div className="font-bold">Dr. Elena Vance</div>
              <div className="text-sm opacity-60">Chief Technology Officer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
