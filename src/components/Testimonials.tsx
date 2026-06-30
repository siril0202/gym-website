import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative gradient glowing lights */}
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-brand-blue/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Elite Cohort
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Voice of the Titan Elite
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Read directly from local business leaders, physicians, and athletes who call Titan Elite their physical headquarters.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              id={`testimonial-card-${testimonial.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl relative border border-white/5 flex flex-col justify-between hover:border-brand-blue-bright/25 transition-colors duration-300"
            >
              <div>
                {/* Quote Icon decorative */}
                <div className="text-brand-blue-bright/25 mb-4">
                  <Quote className="w-8 h-8 fill-brand-blue-bright/10 text-brand-blue-bright" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-blue-bright fill-brand-blue-bright" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author profile */}
              <div className="flex items-center space-x-3.5 pt-6 border-t border-white/5 mt-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-white/10"
                />
                <div>
                  <span className="block font-display font-semibold text-xs sm:text-sm text-white">
                    {testimonial.name}
                  </span>
                  <span className="block font-sans text-[10px] text-gray-500 font-medium mb-1.5 leading-none">
                    {testimonial.role}
                  </span>
                  <span className="inline-block font-mono text-[9px] uppercase tracking-widest text-brand-blue-bright font-semibold bg-brand-blue/15 px-2 py-0.5 border border-brand-blue-bright/20 rounded">
                    {testimonial.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
