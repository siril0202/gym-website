import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Image, Maximize2 } from 'lucide-react';

type FilterCategory = 'All' | 'Facility' | 'Equipments' | 'Training' | 'Recovery';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories: FilterCategory[] = ['All', 'Facility', 'Equipments', 'Training', 'Recovery'];

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="gallery" className="py-24 bg-[#030303] relative overflow-hidden">
      {/* Glow highlight background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-blue/3 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-blue-bright font-semibold block mb-3">
            Elite Space
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-5">
            The Titan Sanctuary Tour
          </h2>
          <div className="w-16 h-[2px] bg-brand-blue-bright mx-auto mb-6 shadow-[0_0_8px_#3b82f6]" />
          <p className="text-gray-400 text-sm sm:text-base font-light">
            Take a visual tour through our meticulously managed, ultra-premium lifting sanctuary located in Madurai.
          </p>

          {/* Gallery Category Filter Filters */}
          <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`btn-filter-${cat.toLowerCase()}`}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-lg font-display uppercase tracking-widest text-[10px] sm:text-xs font-semibold border transition-all duration-300 cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-brand-blue text-white border-transparent shadow-[0_0_15px_rgba(0,82,255,0.3)]'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Dynamic Masonry / Bento layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                id={`gallery-item-${item.id}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-panel border border-white/5 cursor-pointer"
                onClick={() => setSelectedImage(item.image)}
              >
                {/* Photo */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Content Block */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-brand-blue-bright uppercase bg-brand-blue/15 px-2.5 py-0.5 border border-brand-blue-bright/20 rounded-md block w-fit mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-display font-semibold text-sm sm:text-base text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>

                  <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4 text-brand-blue-bright" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full screen Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            id="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              id="lightbox-container"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Selected view"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain max-h-[80vh] rounded-xl"
              />
              <button
                id="lightbox-close-btn"
                className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/15 text-white p-2.5 rounded-full hover:bg-white hover:text-black cursor-pointer transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <Maximize2 className="w-4 h-4 rotate-45" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
