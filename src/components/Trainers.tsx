import { motion } from 'motion/react';
import { TRAINERS } from '../data';
import { Award, ShieldAlert, Sparkles, Star } from 'lucide-react';

interface TrainersProps {
  onBookTrainer: (trainerName: string) => void;
}

export default function Trainers({ onBookTrainer }: TrainersProps) {
  return (
    <section id="trainers" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Visual background assets */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-brand-blue/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Elite Instructors
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Meet the Titan Architects
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Our master practitioners do not just count reps. They represent elite academic certifications, 
            years of professional athletic experience, and clinical knowledge.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              id={`trainer-card-${trainer.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group glass-panel rounded-2xl overflow-hidden flex flex-col h-full border border-white/5 hover:border-brand-blue-bright/30 transition-all duration-300"
            >
              {/* Photo Area */}
              <div className="relative h-80 overflow-hidden bg-black">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Visual Cover mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Experience Floating Badge */}
                <span className="absolute top-4 right-4 bg-black/75 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full">
                  {trainer.experience} Exp
                </span>
              </div>

              {/* Text / Details Area */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-brand-blue-bright uppercase font-bold block mb-1">
                    {trainer.specialty}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight mb-2">
                    {trainer.name}
                  </h3>
                  <span className="text-gray-400 text-xs sm:text-sm italic font-light block mb-4">
                    {trainer.role}
                  </span>
                  
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {trainer.bio}
                  </p>

                  {/* Certifications Block */}
                  <div className="mb-8">
                    <span className="flex items-center text-white font-display text-xs font-semibold tracking-wider uppercase mb-3">
                      <Award className="w-4 h-4 text-brand-blue-bright mr-1.5" />
                      Certifications
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert, cIdx) => (
                        <span
                          key={cIdx}
                          className="bg-white/5 border border-white/5 text-gray-300 font-sans text-[10px] sm:text-xs px-2.5 py-1 rounded-md"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Booking Trigger */}
                <button
                  id={`btn-book-trainer-${trainer.id}`}
                  onClick={() => onBookTrainer(trainer.name)}
                  className="w-full py-3.5 bg-white/5 hover:bg-brand-blue text-white hover:text-white border border-white/10 hover:border-transparent rounded-xl font-display uppercase tracking-widest text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Star className="w-3.5 h-3.5 text-brand-blue-bright fill-brand-blue-bright" />
                  <span>Reserve Session</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
