import { useState } from 'react';
import { motion } from 'motion/react';
import { PROGRAMS } from '../data';
import { Activity, Clock, Flame, ChevronRight } from 'lucide-react';

interface ProgramsProps {
  onRegisterInterest: (programTitle: string) => void;
}

export default function Programs({ onRegisterInterest }: ProgramsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="programs" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative ambient background blur */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Titan Blueprints
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Bespoke Athletic Programs
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Every regime at Titan Elite is designed using scientific biomechanical models, 
            calibrated around progressive loads, and completely tailored to your biomarkers.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((program, index) => {
            const isHovered = hoveredId === program.id;
            return (
              <motion.div
                key={program.id}
                id={`program-card-${program.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredId(program.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative h-[480px] rounded-2xl overflow-hidden glass-panel glass-card-hover group flex flex-col justify-end p-6 sm:p-8 cursor-pointer"
              >
                {/* Background Image with Scale Zoom */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={program.image}
                    alt={program.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Luxury color gradient mask */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-transparent z-1" />
                  <div className="absolute inset-0 bg-black/40 transition-opacity duration-500 group-hover:opacity-10 z-1" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 w-full">
                  {/* Badges */}
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="font-mono text-[10px] tracking-widest text-brand-blue-bright uppercase bg-brand-blue/15 px-3 py-1 border border-brand-blue-bright/20 rounded-full font-semibold">
                      {program.intensity}
                    </span>
                    <span className="flex items-center text-gray-400 font-mono text-[10px] tracking-widest uppercase">
                      <Clock className="w-3 h-3 mr-1 text-brand-blue-bright" />
                      {program.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-3 group-hover:text-brand-blue-bright transition-colors">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 text-sm font-light mb-6 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {program.description}
                  </p>

                  {/* Program Features - Dynamic slide-up list on hover or mobile always-visible styling */}
                  <div className="overflow-hidden">
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={isHovered ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="hidden md:block mb-6 pt-4 border-t border-white/5 space-y-2"
                    >
                      {program.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center space-x-2">
                          <Activity className="w-3.5 h-3.5 text-brand-blue-bright shrink-0" />
                          <span className="text-xs text-gray-400 font-light">{feat}</span>
                        </div>
                      ))}
                    </motion.div>

                    {/* Always visible on mobile, hidden on desktop unless hovered */}
                    <div className="block md:hidden mb-6 pt-3 border-t border-white/5 space-y-1.5">
                      {program.features.slice(0, 2).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center space-x-2">
                          <Activity className="w-3 h-3 text-brand-blue-bright shrink-0" />
                          <span className="text-[11px] text-gray-400 font-light">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <button
                    id={`btn-interest-${program.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRegisterInterest(program.title);
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-white/5 hover:bg-brand-blue hover:text-white text-white border border-white/10 hover:border-transparent py-3 rounded-lg font-display uppercase tracking-widest text-xs font-semibold cursor-pointer transition-all duration-300"
                  >
                    <span>Request Briefing</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
