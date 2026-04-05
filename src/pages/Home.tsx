import { motion } from 'motion/react';
import { ArrowRight, Globe, Zap, Shield, Rocket, BarChart3, Truck, Ship, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent dark:from-brand-blue/30" />
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              Next-Gen Logistics
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-slate-900 dark:text-white">
              Connecting the <span className="text-brand-blue dark:text-brand-blue">World</span> with <span className="text-brand-orange italic">Speed</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
              World Speed International Tech and Logistics Global Ltd provides global information technology, procurement, custom clearance, shipping logistics, forwarding, transportation & warehouse solutions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/tracking"
                className="bg-brand-blue text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-blue/90 transition-all hover:shadow-xl active:scale-95"
              >
                Track Shipment <ArrowRight size={20} />
              </Link>
              <Link
                to="/services"
                className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Our Services
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000"
                alt="Global Logistics"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">99.9%</div>
                    <div className="text-xs uppercase tracking-widest opacity-80">Delivery Precision</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <Truck className="text-brand-orange mb-2" size={32} />
              <div className="text-sm font-bold">Smart Fleet</div>
              <div className="text-[10px] opacity-60">AI Optimized Routing</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <Shield className="text-brand-blue mb-2" size={32} />
              <div className="text-sm font-bold">Secure Global</div>
              <div className="text-[10px] opacity-60">Blockchain Tracking</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Countries Served', value: '150+' },
            { label: 'Daily Shipments', value: '25k+' },
            { label: 'Global Partners', value: '500+' },
            { label: 'Tech Solutions', value: '12' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 text-brand-orange">{stat.value}</div>
              <div className="text-sm uppercase tracking-widest opacity-70">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Expertise</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We provide a comprehensive suite of logistics and technology services designed to power modern businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Ship className="w-10 h-10" />,
                title: 'Freight Forwarding',
                desc: 'Global sea and air freight solutions with optimized routes and competitive pricing.',
              },
              {
                icon: <Truck className="w-10 h-10" />,
                title: 'Customs Clearance',
                desc: 'Expert handling of customs documentation and procedures for smooth international trade.',
              },
              {
                icon: <Globe className="w-10 h-10" />,
                title: 'Global Procurement',
                desc: 'Strategic sourcing and procurement services to optimize your global supply chain.',
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700"
              >
                <div className="text-brand-orange mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <Link to="/services" className="text-brand-blue font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand-orange rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/20 rounded-full -ml-32 -mb-32 blur-3xl" />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10">Ready to optimize your global logistics?</h2>
          <p className="text-xl mb-10 opacity-90 relative z-10 max-w-2xl mx-auto">
            Join hundreds of businesses that trust World Speed for their international shipping and technology needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link
              to="/contact"
              className="bg-brand-blue text-white px-10 py-4 rounded-xl font-bold hover:bg-brand-blue/90 transition-all shadow-lg"
            >
              Get a Quote
            </Link>
            <Link
              to="/tracking"
              className="bg-white text-brand-orange px-10 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-lg"
            >
              Track a Package
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
