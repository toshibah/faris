import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Globe, Menu, X, Rocket, Shield, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Technology', path: '/technology' },
  { name: 'Tracking', path: '/tracking' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Globe className="w-8 h-8 text-brand-blue group-hover:rotate-12 transition-transform duration-300" />
            <Zap className="w-4 h-4 text-brand-orange absolute -top-1 -right-1" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tighter text-brand-blue dark:text-white">
              WORLD<span className="text-brand-orange">SPEED</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest opacity-70">
              International Tech
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-brand-orange',
                location.pathname === item.path
                  ? 'text-brand-orange'
                  : 'text-slate-600 dark:text-slate-300'
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/tracking"
            className="bg-brand-blue text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand-blue/90 transition-all hover:shadow-lg active:scale-95"
          >
            Track Shipment
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-900 dark:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 border-t dark:border-slate-800 p-6 flex flex-col gap-4 md:hidden shadow-xl"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                'text-lg font-medium py-2',
                location.pathname === item.path
                  ? 'text-brand-orange'
                  : 'text-slate-600 dark:text-slate-300'
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/tracking"
            onClick={() => setIsOpen(false)}
            className="bg-brand-blue text-white px-6 py-3 rounded-xl text-center font-semibold"
          >
            Track Shipment
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
