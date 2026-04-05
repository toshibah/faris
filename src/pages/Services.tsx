import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Ship, Plane, Truck, Package, Shield, BarChart, Globe, Zap, Clock, ArrowRight, Cpu, Rocket, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Ship />,
    title: 'Global Freight Forwarding',
    description: 'Navigate the complexities of international trade with our versatile freight solutions. We handle diverse cargo types, from oversized industrial machinery and hazardous materials to delicate perishables. Choose Sea Freight for cost-effective bulk shipments over long distances, or Air Freight for high-value, time-critical goods that require the fastest possible transit. Our experts manage all documentation and customs brokerage to ensure a smooth, compliant journey.',
    features: ['Multi-modal Transport', 'Customs Brokerage', 'Cargo Insurance', 'Real-time Tracking']
  },
  {
    icon: <BarChart />,
    title: 'Supply Chain Management',
    description: 'Transform your logistics into a strategic asset. Our end-to-end solutions provide total visibility across your entire network, helping you identify bottlenecks before they impact your bottom line. By optimizing inventory levels and reducing lead times, we help businesses remain resilient against global market fluctuations. Whether you are a growing e-commerce brand or an established manufacturer, we tailor our flow management to your specific scale and speed.',
    features: ['Inventory Optimization', 'Vendor Management', 'Demand Forecasting', 'Warehouse Solutions']
  },
  {
    icon: <Zap />,
    title: 'Express Delivery Solutions',
    description: 'When every second counts, our express network delivers with unmatched precision. We specialize in "last-mile" delivery, ensuring that the final leg of the journey is as fast as the first. Our cross-border express services bypass traditional delays, providing a competitive edge for businesses that promise rapid fulfillment. Benefit from instant milestone notifications and proactive delay mitigation, keeping your customers informed and satisfied throughout the process.',
    features: ['Next-Day Delivery', 'Priority Handling', 'Door-to-Door Service', 'Instant Notifications']
  },
  {
    icon: <Cpu />,
    title: 'Technology Solutions',
    description: 'Modernize your logistics infrastructure with our suite of digital tools. We provide robust API integrations that connect your existing ERP directly to our global network for automated booking and tracking. Our AI-driven predictive analytics help you anticipate demand spikes and optimize routing in real-time. Furthermore, our blockchain-backed security ensures that every transaction and shipment record is immutable and transparent, providing a single source of truth for all stakeholders.',
    features: ['API Integrations', 'Predictive Analytics', 'Blockchain Security', 'Smart Dashboards']
  },
  {
    icon: <Shield />,
    title: 'Secure Smart Logistics',
    description: 'Ensure the absolute integrity of your high-value or sensitive goods. Our smart logistics solutions utilize advanced IoT sensors to monitor environmental conditions—such as temperature, humidity, and shock—in real-time. This is essential for pharmaceutical, electronics, and luxury goods industries where even minor deviations can be costly. Combined with 24/7 digital surveillance and automated asset recovery protocols, we provide a fortress-like environment for your cargo.',
    features: ['IoT Monitoring', 'Asset Recovery', 'Risk Mitigation', '24/7 Surveillance']
  },
  {
    icon: <Headphones />,
    title: 'Strategic Consulting',
    description: 'Leverage our deep industry insights to future-proof your logistics strategy. Our consultants conduct thorough network redesigns to uncover hidden cost savings and improve overall efficiency. We also specialize in sustainability audits, helping you implement green logistics practices that align with global ESG standards and reduce your carbon footprint. From regulatory compliance to market entry strategies, we provide the roadmap for your international expansion.',
    features: ['Network Design', 'Sustainability Audits', 'Cost Reduction', 'Regulatory Compliance']
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider mb-6"
          >
            <Globe size={14} />
            World-Class Expertise
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Our <span className="text-brand-orange">Core</span> Services
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            World Speed International Tech & Global Logistics combines decades of industry experience with cutting-edge digital innovation to deliver solutions that are as fast as they are reliable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 hover:border-brand-orange/30 transition-all hover:shadow-2xl flex flex-col"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-brand-blue group-hover:bg-brand-orange group-hover:text-white transition-all mb-8 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-orange transition-colors">{service.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
                {service.description}
              </p>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="text-brand-blue font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto">
                Inquire Now <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Value Proposition Section */}
        <div className="mt-32 relative">
          <div className="absolute inset-0 bg-brand-blue rounded-[4rem] -rotate-1 scale-105 opacity-5 dark:opacity-20" />
          <div className="relative bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-slate-800 p-12 md:p-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center shadow-xl">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Why Choose <span className="text-brand-blue">World Speed</span>?
              </h2>
              <div className="space-y-8">
                {[
                  { 
                    title: 'Precision Technology', 
                    desc: 'Our proprietary tech stack ensures 100% visibility and data-driven decision making at every step.',
                    icon: <Cpu className="text-brand-orange" />
                  },
                  { 
                    title: 'Global Network', 
                    desc: 'With partners in over 150 countries, we possess the local knowledge and global reach to handle any challenge.',
                    icon: <Globe className="text-brand-blue" />
                  },
                  { 
                    title: 'Customer-First Approach', 
                    desc: 'We don\'t just move boxes; we build partnerships. Your success is the primary metric of our performance.',
                    icon: <Rocket className="text-brand-orange" />
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center shrink-0 shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div ref={sectionRef} className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-square lg:aspect-auto lg:h-full min-h-[400px]">
              <motion.img
                style={{ y }}
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000"
                alt="Modern Logistics"
                className="absolute inset-0 w-full h-[120%] object-cover -top-[10%]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/40 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                  <p className="text-brand-blue dark:text-brand-orange font-bold text-lg mb-1 italic">"Speed is our name, precision is our game."</p>
                  <p className="text-xs uppercase tracking-widest opacity-60">The World Speed Promise</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-32 text-center">
          <h2 className="text-3xl font-bold mb-6">Need a tailored solution?</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto">
            Our experts are ready to design a custom logistics strategy that fits your unique business requirements.
          </p>
          <Link to="/contact" className="bg-brand-blue text-white px-12 py-5 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all shadow-xl hover:shadow-brand-blue/20 active:scale-95">
            Start Your Journey
          </Link>
        </div>
      </div>
    </div>
  );
}

