import { Shield, Mail, Phone, MapPin, Instagram, Youtube, Facebook, Twitter } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Programs', target: 'programs' },
    { label: 'Memberships', target: 'membership' },
    { label: 'Elite Trainers', target: 'trainers' },
    { label: 'Transformation proof', target: 'transformations' },
    { label: 'Calculators & Labs', target: 'tools' },
    { label: 'Sanctuary Gallery', target: 'gallery' },
  ];

  return (
    <footer id="site-footer" className="bg-[#020202] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      {/* Soft light accents */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand details (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <button
              id="footer-logo-btn"
              onClick={() => onNavClick('hero')}
              className="flex items-center space-x-2 focus:outline-none text-left cursor-pointer"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-black border border-brand-blue/30 text-brand-blue-bright">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-display font-bold text-lg leading-none tracking-widest text-white">
                  TITAN <span className="text-brand-blue-bright">ELITE</span>
                </span>
                <span className="block font-mono text-[9px] tracking-widest text-gray-400 font-medium">
                  MADURAI, TN
                </span>
              </div>
            </button>

            <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
              Madurai's gold-standard physical culture temple. Integrating premium Italian Biostrength® load dynamics, 
              clinical body metric analysis, and luxury wellness lounges under one roof.
            </p>

            {/* Social media connections */}
            <div className="flex items-center space-x-4">
              <a
                href="#instagram"
                className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-brand-blue-bright/50 transition-colors"
                aria-label="Instagram handle link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-brand-blue-bright/50 transition-colors"
                aria-label="YouTube channel link"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-brand-blue-bright/50 transition-colors"
                aria-label="Facebook page link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:border-brand-blue-bright/50 transition-colors"
                aria-label="Twitter/X profile link"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation link lists (3 columns) */}
          <div className="lg:col-span-3 lg:col-start-6 space-y-6">
            <h3 className="font-display font-semibold text-xs sm:text-sm text-white uppercase tracking-widest">
              Club Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    id={`footer-link-${link.target}`}
                    onClick={() => onNavClick(link.target)}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours and Operation timings (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="font-display font-semibold text-xs sm:text-sm text-white uppercase tracking-widest">
              Timings & Timetable
            </h3>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-gray-400">
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="font-light">Monday - Friday</span>
                <span className="font-mono text-white text-xs">05:00 - 23:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="font-light">Saturday</span>
                <span className="font-mono text-white text-xs">06:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="font-light">Sunday</span>
                <span className="font-mono text-white text-xs">06:00 - 20:00</span>
              </li>
              <li className="flex justify-between text-brand-blue-bright pt-1">
                <span className="font-semibold uppercase tracking-wider text-[10px]">VIP Pro/Elite Keycard</span>
                <span className="font-mono text-xs font-bold">24 / 7 / 365</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Sub bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-gray-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {currentYear} Titan Elite Fitness Club. All Rights Reserved.</p>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-gray-700"></span>
            <p>
              Designed & developed by{' '}
              <a
                href="https://codewithsiril.site"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-blue-bright hover:text-white hover:underline font-medium transition-colors"
              >
                CodeWithSiril
              </a>
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-gray-400 transition-colors">Privacy Policy</span>
            <span className="w-1 h-1 rounded-full bg-gray-700"></span>
            <span className="hover:text-gray-400 transition-colors">Terms of Admission</span>
            <span className="w-1 h-1 rounded-full bg-gray-700"></span>
            <span className="text-yellow-500 font-mono font-semibold">Demonstration Portfolio Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
