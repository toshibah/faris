import { Globe, Mail, Phone, MapPin, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Globe className="w-8 h-8 text-brand-orange" />
            <span className="text-xl font-bold tracking-tighter text-white">
              WORLD<span className="text-brand-orange">SPEED</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-6 opacity-70">
            World Speed International Tech and Logistics Global Ltd provides global information technology, procurement, custom clearance, shipping logistics, forwarding, transportation & warehouse solutions.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-orange transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-orange transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-brand-orange transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-orange transition-colors">Our Services</Link></li>
            <li><Link to="/technology" className="hover:text-brand-orange transition-colors">Technology</Link></li>
            <li><Link to="/tracking" className="hover:text-brand-orange transition-colors">Track Shipment</Link></li>
            <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-brand-orange transition-colors">Freight Forwarding</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Supply Chain Management</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Express Delivery</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Digital Innovation</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Smart Logistics</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-orange shrink-0" />
              <span>599 Castro St, Mountain View, CA 94041, USA</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-orange shrink-0" />
              <span>+254 111 655077</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-orange shrink-0" />
              <span>parisnjeru@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-50">
        <div className="flex flex-col gap-1">
          <p>© 2026 World Speed International Tech and Logistics Global Ltd. All rights reserved.</p>
          <p>
            Design & Developed by{' '}
            <a href="mailto:jamenya1988@gmail.com" className="hover:text-brand-orange transition-colors font-medium">
              Kepler Camp Codes
            </a>
          </p>
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}
