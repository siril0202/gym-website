import { motion } from 'motion/react';
import { Play, ArrowRight, Award, Flame, Users } from 'lucide-react';

interface HeroProps {
  onCtaClick: (sectionId: string) => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Media */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Soft radial overlay to ensure absolute readability and high-contrast luxury atmosphere */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-black/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-transparent z-10" />

        {/* Cinematic atmospheric video loop */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-45 scale-[1.05]"
          poster="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1600"
        >
          {/* Public reliable royalty-free dark athletic training video clip */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-man-training-with-dumbbells-in-the-gym-42171-large.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:py-32 flex flex-col justify-center min-h-screen w-full">
        <div className="max-w-3xl">
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-brand-blue/15 border border-brand-blue-bright/30 px-3.5 py-1.5 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-blue-bright animate-ping"></span>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-medium">
              Madurai's First Ultra-Luxury Strength Club
            </span>
          </motion.div>

          {/* Majestic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white mb-6 leading-[1.05]"
          >
            Build Strength.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-brand-blue-bright drop-shadow-xl">
              Dominate Limits.
            </span>
          </motion.h1>

          {/* Descriptive Pitch */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-base sm:text-lg lg:text-xl font-light mb-10 leading-relaxed max-w-2xl"
          >
            Step into <span className="text-white font-medium">Titan Elite</span>. 
            A premium sanctuary curated for celebrities, world-class athletes, and dedicated achievers. 
            Experience pristine biomechanics, cryogenic recovery lounges, and legendary custom blueprints right in Madurai.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <button
              id="hero-cta-join"
              onClick={() => onCtaClick('membership')}
              className="group flex items-center justify-center space-x-3 bg-brand-blue hover:bg-brand-blue-bright text-white font-display uppercase tracking-widest text-xs font-bold py-4 px-8 rounded-lg shadow-[0_4px_25px_rgba(0,82,255,0.4)] hover:shadow-[0_4px_35px_rgba(0,82,255,0.6)] cursor-pointer transition-all duration-300"
            >
              <span>Join Today</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-cta-trial"
              onClick={() => onCtaClick('contact')}
              className="group flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/30 font-display uppercase tracking-widest text-xs font-bold py-4 px-8 rounded-lg backdrop-blur-md cursor-pointer transition-all duration-300"
            >
              <Play className="w-3.5 h-3.5 text-brand-blue-bright group-hover:scale-110 transition-transform" />
              <span>Start Free Trial</span>
            </button>
          </motion.div>
        </div>

        {/* Feature stats at the bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10"
        >
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-brand-blue-bright">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-white tracking-tight">12k+ sq ft</span>
              <span className="block font-sans text-xs text-gray-400 font-medium tracking-wide">Lifting Sanctuary</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-brand-blue-bright">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-white tracking-tight">Biostrength®</span>
              <span className="block font-sans text-xs text-gray-400 font-medium tracking-wide">Elite Italian Gear</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-brand-blue-bright">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-white tracking-tight">VIP Only</span>
              <span className="block font-sans text-xs text-gray-400 font-medium tracking-wide">Capped Memberships</span>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-brand-blue-bright">
              <span className="block font-mono text-sm font-bold text-brand-blue-bright">24/7</span>
            </div>
            <div>
              <span className="block font-display text-xl font-bold text-white tracking-tight">Biometric</span>
              <span className="block font-sans text-xs text-gray-400 font-medium tracking-wide">Sauna & Gym Entry</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
