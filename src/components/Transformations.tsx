import { useState } from 'react';
import { motion } from 'motion/react';
import { TRANSFORMATION_STORIES } from '../data';
import { MoveLeft, MoveRight, Star, Clock, Trophy } from 'lucide-react';

export default function Transformations() {
  // We can track the image slider slider split position (percentage) for each story
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    'story-1': 50,
    'story-2': 50,
  });

  const handleSliderMove = (id: string, value: number) => {
    setSliderPositions((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <section id="transformations" className="py-24 bg-[#030303] relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-blue/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Real Proof
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            Legendary Transformations
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            No magic filters, no shortcuts. Only pristine nutritional adherence, persistent biomechanical load progression, 
            and dedicated coaching. Move the sliders to reveal the results.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {TRANSFORMATION_STORIES.map((story) => {
            const currentSplit = sliderPositions[story.id] ?? 50;

            return (
              <motion.div
                key={story.id}
                id={`transformation-card-${story.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center border border-white/5"
              >
                {/* Interactive Drag Before/After Canvas */}
                <div className="relative w-full max-w-[320px] aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shrink-0 group select-none">
                  {/* After Image (Background) */}
                  <img
                    src={story.afterImg}
                    alt={`${story.name} After`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 z-10 bg-brand-blue text-white font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                    AFTER
                  </div>

                  {/* Before Image (Clip-path based Overlay) */}
                  <div
                    className="absolute inset-0 w-full h-full"
                    style={{ clipPath: `polygon(0 0, ${currentSplit}% 0, ${currentSplit}% 100%, 0 100%)` }}
                  >
                    <img
                      src={story.beforeImg}
                      alt={`${story.name} Before`}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 z-10 bg-white/10 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 border border-white/20 rounded-md">
                      BEFORE
                    </div>
                  </div>

                  {/* Split Line Indicator & Slider Pin */}
                  <div
                    className="absolute top-0 bottom-0 w-[2px] bg-brand-blue-bright shadow-[0_0_8px_#3b82f6] z-20 cursor-ew-resize pointer-events-none"
                    style={{ left: `${currentSplit}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-brand-blue border-2 border-brand-blue-bright text-white flex items-center justify-center shadow-lg">
                      <div className="flex space-x-0.5">
                        <MoveLeft className="w-2.5 h-2.5 shrink-0" />
                        <MoveRight className="w-2.5 h-2.5 shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* HTML Range Input Overlay to Control the Split */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={currentSplit}
                    onChange={(e) => handleSliderMove(story.id, Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    aria-label="Before after transition slider"
                  />
                </div>

                {/* Testimonial & Details Content */}
                <div className="flex-grow flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-brand-blue-bright fill-brand-blue-bright" />
                      ))}
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1">
                      {story.name}
                    </h3>
                    <span className="text-brand-blue-bright font-mono text-xs uppercase tracking-widest font-semibold block mb-4">
                      {story.achievement}
                    </span>

                    <blockquote className="text-gray-300 text-sm font-light italic leading-relaxed mb-6">
                      "{story.quote}"
                    </blockquote>
                  </div>

                  {/* Stats Pill boxes */}
                  <div className="grid grid-cols-3 gap-3 pt-6 border-t border-white/5">
                    <div className="bg-white/5 border border-white/5 rounded-lg p-2.5 text-center">
                      <span className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-1">Before</span>
                      <span className="block font-sans text-xs sm:text-sm font-semibold text-gray-300">{story.beforeStats.split(' / ')[0]}</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-lg p-2.5 text-center">
                      <span className="block font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-1">After</span>
                      <span className="block font-sans text-xs sm:text-sm font-semibold text-brand-blue-bright">{story.afterStats.split(' / ')[0]}</span>
                    </div>
                    <div className="bg-brand-blue/10 border border-brand-blue-bright/20 rounded-lg p-2.5 text-center">
                      <span className="block font-mono text-[10px] text-brand-blue-bright uppercase tracking-widest mb-1 flex items-center justify-center">
                        <Clock className="w-3 h-3 mr-1" /> Period
                      </span>
                      <span className="block font-sans text-xs sm:text-sm font-semibold text-white">{story.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
