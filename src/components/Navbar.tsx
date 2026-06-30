import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'programs', label: 'Programs' },
    { id: 'membership', label: 'Memberships' },
    { id: 'trainers', label: 'Trainers' },
    { id: 'transformations', label: 'Before & After' },
    { id: 'tools', label: 'Calculators' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Inquiry' },
  ];

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3 bg-black/85 backdrop-blur-xl border-b border-white/5 shadow-lg'
          : 'py-5 bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <button
          id="logo-btn"
          onClick={() => onNavClick('hero')}
          className="flex items-center space-x-2 focus:outline-none group cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-black border border-brand-blue/30 overflow-hidden group-hover:border-brand-blue/80 transition-all duration-300">
            <Shield className="w-5 h-5 text-brand-blue-bright group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-brand-blue/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </div>
          <div className="text-left">
            <span className="block font-display font-bold text-lg leading-none tracking-widest text-white">
              TITAN <span className="text-brand-blue-bright">ELITE</span>
            </span>
            <span className="block font-mono text-[9px] tracking-widest text-gray-400 font-medium">
              MADURAI, TN
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => onNavClick(item.id)}
              className={`relative font-display text-sm uppercase tracking-wider font-medium cursor-pointer py-1 transition-colors ${
                activeSection === item.id
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-blue-bright shadow-[0_0_8px_#3b82f6]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button & Hamburger */}
        <div className="flex items-center space-x-4">
          <button
            id="join-now-header-btn"
            onClick={() => onNavClick('contact')}
            className="hidden sm:flex items-center space-x-2 font-display uppercase tracking-widest text-xs font-semibold text-white bg-black border border-brand-blue-bright/40 hover:border-brand-blue-bright px-5 py-2.5 rounded-md shadow-[0_0_15px_rgba(0,82,255,0.15)] hover:shadow-[0_0_25px_rgba(0,82,255,0.3)] hover:scale-[1.02] cursor-pointer transition-all duration-300"
          >
            <PhoneCall className="w-3.5 h-3.5 text-brand-blue-bright" />
            <span>Apply Now</span>
          </button>

          {/* Hamburger Menu Icon */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavClick(item.id);
                  }}
                  className={`w-full text-left py-3 px-4 font-display text-sm uppercase tracking-widest font-semibold rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'text-white bg-brand-blue/20 border-l-2 border-brand-blue-bright'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 px-4">
                <button
                  id="join-now-mobile-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavClick('contact');
                  }}
                  className="w-full flex items-center justify-center space-x-2 font-display uppercase tracking-widest text-xs font-semibold text-white bg-brand-blue py-3.5 rounded-lg shadow-[0_0_20px_rgba(0,82,255,0.4)] cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Request VIP Access</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
