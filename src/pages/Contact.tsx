import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Globe, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-8">Get in Touch</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
              Have a question about our services or need a custom logistics solution? Our team of experts is ready to help you connect your business to the world.
            </p>

            <div className="space-y-8">
              {[
                { icon: <MapPin />, title: 'Our Headquarters', detail: '599 Castro St, Mountain View, CA 94041, USA' },
                { icon: <Phone />, title: 'Call Us', detail: '+254 111 655077' },
                { icon: <Mail />, title: 'Email Us', detail: 'parisnjeru@gmail.com' },
                { icon: <MessageSquare />, title: 'Support', detail: 'Open 24 hours (Sunday to Saturday)' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-slate-500">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold ml-1">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">Subject</label>
                <select className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-brand-blue transition-all">
                  <option>General Inquiry</option>
                  <option>Request a Quote</option>
                  <option>Partnership</option>
                  <option>Technical Support</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 outline-none focus:ring-2 focus:ring-brand-blue transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-brand-orange/90 transition-all active:scale-95"
              >
                {isSent ? 'Message Sent!' : 'Send Message'} <Send size={20} />
              </button>
              {isSent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-green-500 font-medium text-sm"
                >
                  Thank you! We'll get back to you shortly.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Map Placeholder */}
      <div className="mt-24 h-[400px] bg-slate-100 dark:bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <Globe className="w-96 h-96 text-brand-blue" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white">
              <MapPin />
            </div>
            <div>
              <div className="font-bold">World Speed HQ</div>
              <div className="text-xs opacity-60">Global Logistics Center</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
