import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { galleryImages } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ['All', 'Indoor', 'Outdoor', 'Studio', 'Community'];

  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.tag === activeFilter);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredImages.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="gallery" className="py-24 bg-zinc-950 border-t border-white/5 relative">
      <div className="absolute top-10 right-10 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-3.5 py-1.5 rounded border border-lime-400/20 font-bold">
            Our Facility
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black italic tracking-tighter text-zinc-50 uppercase mt-5">
            Day One <span className="text-lime-400">Gym Gallery</span>
          </h2>
          <p className="text-zinc-400 font-sans mt-4 text-sm sm:text-base">
            Explore our state-of-the-art indoor training layout, unique outdoor strongman conditioning zone, and welcoming family atmosphere in Lampasas.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                activeFilter === filter
                  ? 'bg-lime-400 text-zinc-950 font-bold border-lime-400 shadow-[0_0_20px_rgba(204,255,0,0.2)]'
                  : 'bg-zinc-900 text-zinc-400 border-white/5 hover:text-zinc-100 hover:border-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/5 bg-zinc-900 cursor-pointer shadow-xl"
              >
                {/* Background Image */}
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Cover Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[9px] font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-2.5 py-1 rounded w-fit mb-3 font-bold border border-lime-400/10">
                    {img.tag}
                  </span>
                  <h4 className="text-base font-display font-black italic text-zinc-50 uppercase tracking-tight">
                    {img.title}
                  </h4>
                  <p className="text-xs text-zinc-300 font-sans mt-1">
                    {img.description}
                  </p>

                  {/* Maximize Icon */}
                  <div className="absolute top-4 right-4 p-2 bg-zinc-900/80 border border-white/5 rounded-xl text-zinc-300 group-hover:text-lime-400 transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-zinc-950/95 z-50 flex items-center justify-center p-4 md:p-8"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 p-3 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-lime-400 rounded-full cursor-pointer hover:scale-105 transition-all z-50"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center">
                
                {/* Main Lightbox Image */}
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  src={filteredImages[lightboxIndex].imageUrl}
                  alt={filteredImages[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                  onClick={(e) => e.stopPropagation()}
                />

                {/* Caption Detail Panel */}
                <div 
                  className="bg-zinc-900 border border-white/5 p-5 rounded-3xl mt-4 w-full text-center max-w-xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-[10px] font-mono tracking-widest text-lime-400 uppercase bg-lime-400/10 px-2.5 py-1 rounded font-bold border border-lime-400/10">
                    {filteredImages[lightboxIndex].tag}
                  </span>
                  <h3 className="text-lg font-display font-black italic text-zinc-50 uppercase tracking-tight mt-3">
                    {filteredImages[lightboxIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1.5 leading-relaxed">
                    {filteredImages[lightboxIndex].description}
                  </p>
                </div>

                {/* Left Arrow Navigation */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:-left-16 p-3 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-lime-400 rounded-full cursor-pointer hover:scale-105 transition-all"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right Arrow Navigation */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:-right-16 p-3 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-lime-400 rounded-full cursor-pointer hover:scale-105 transition-all"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
